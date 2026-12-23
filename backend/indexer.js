/**
 * Multichain Event Indexer for Robin Pump Launchpad
 * Connects via viem to every configured live chain, parses on-chain logs,
 * stores in Database with chain_id, and broadcasts over WebSockets.
 */

const { createPublicClient, http, parseAbiItem } = require('viem');
const { query } = require('./db.js');
const { getChains } = require('./chains.js');
require('dotenv').config();

// ABIs to watch
const EVENT_TOKEN_CREATED = parseAbiItem('event TokenCreated(address indexed tokenAddress, address indexed curveAddress, address indexed creator, string name, string symbol, string metadataUri, uint256 creatorTaxBps, uint256 holderTaxBps, uint256 timestamp)');
const EVENT_PURCHASED = parseAbiItem('event TokensPurchased(address indexed buyer, uint256 ethPaid, uint256 tokensReceived, uint256 protocolFee, uint256 creatorTax, uint256 holderTax)');
const EVENT_SOLD = parseAbiItem('event TokensSold(address indexed seller, uint256 tokensIn, uint256 ethReturned, uint256 protocolFee, uint256 creatorTax, uint256 holderTax)');
const EVENT_GRADUATED = parseAbiItem('event UniswapV4Graduated(address indexed token, uint256 ethGraduated, uint256 tokensGraduated, address uniswapV4Pool)');

/**
 * Handle new token deployment event
 */
async function handleTokenCreated(log, broadcast, chain) {
  const { tokenAddress, curveAddress, creator, name, symbol, metadataUri, creatorTaxBps, holderTaxBps } = log.args;
  const chainId = chain ? chain.id : 4663;
  const chainName = chain ? chain.name : 'Robinhood Chain';

  console.log(`🚀 [Indexer:${chainId}] New token created on ${chainName}: $${symbol} (${tokenAddress})`);

  await query(
    `INSERT INTO tokens (id, chain_id, curve_address, name, symbol, description, logo_url, creator, real_eth, tokens_left, creator_tax_bps, holder_tax_bps)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0.0, 800000000, ?, ?)
     ON CONFLICT(id) DO NOTHING`,
    [tokenAddress, chainId, curveAddress, name, symbol, `Newly launched on ${chainName}`, '🚀', creator, Number(creatorTaxBps), Number(holderTaxBps)]
  );

  if (broadcast) {
    broadcast({
      type: 'TOKEN_CREATED',
      chainId,
      token: { id: tokenAddress, chainId, name, symbol, creator, curveAddress }
    });
  }
}

/**
 * Handle Buy / Sell Trade Event
 */
async function handleTradeEvent(log, isBuy, broadcast, chain, client) {
  const curveAddress = log.address;
  const trader = isBuy ? log.args.buyer : log.args.seller;
  const ethAmount = Number(isBuy ? log.args.ethPaid : log.args.ethReturned) / 1e18;
  const tokenAmount = Number(isBuy ? log.args.tokensReceived : log.args.tokensIn) / 1e18;
  const txHash = log.transactionHash;
  const chainId = chain ? chain.id : 4663;
  const nativeSymbol = chain ? chain.nativeSymbol : 'ETH';
  const nativePrice = (chain && chain.nativePriceUsd) ? chain.nativePriceUsd : 4200;

  console.log(`📈 [Indexer:${chainId}] Trade on ${curveAddress.slice(0, 10)}...: ${isBuy ? 'BUY' : 'SELL'} ${ethAmount.toFixed(4)} ${nativeSymbol}`);

  // 0. Resolve actual token ID from curve address
  let tokenRows = await query('SELECT id, real_eth, volume_24h_usd FROM tokens WHERE curve_address = ? OR id = ?', [curveAddress, curveAddress]);
  let actualTokenId = null;

  if (tokenRows && tokenRows.length > 0) {
    actualTokenId = tokenRows[0].id;
  } else if (client) {
    try {
      const curveToken = await client.readContract({
        address: curveAddress,
        abi: [parseAbiItem('function token() external view returns (address)')],
        functionName: 'token'
      });
      if (curveToken) {
        actualTokenId = curveToken;
        let curveCreator = trader || '0x0000000000000000000000000000000000000000';
        try {
          curveCreator = await client.readContract({
            address: curveAddress,
            abi: [parseAbiItem('function creator() external view returns (address)')],
            functionName: 'creator'
          });
        } catch (ign) {}

        await query(
          `INSERT INTO tokens (id, chain_id, curve_address, name, symbol, description, logo_url, creator, real_eth, tokens_left)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0.0, 800000000)
           ON CONFLICT(id) DO UPDATE SET curve_address = EXCLUDED.curve_address`,
          [curveToken, chainId, curveAddress, `${chain ? chain.shortName : 'Robinhood'} Token`, 'TOKEN', `Live bonding curve on ${chain ? chain.name : 'Robinhood Chain'}`, 'https://gateway.pinata.cloud/ipfs/bafybeieqi7ggpx7l4jwpktsxk7ertrnvirujpgpoffj3fjyg5kqxhviaru', curveCreator]
        );
        tokenRows = [{ id: curveToken, real_eth: 0.0, volume_24h_usd: 0.0 }];
      }
    } catch (e) {
      console.warn(`[Indexer:${chainId}] Could not query on-chain token for curve:`, e.message);
    }
  }

  if (!actualTokenId) {
    console.warn(`[Indexer:${chainId}] Could not resolve token for curve ${curveAddress}, skipping trade record`);
    return;
  }

  // 1. Insert into trades table
  try {
    await query(
      `INSERT INTO trades (chain_id, token_address, tx_hash, trader, is_buy, eth_amount, token_amount)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(tx_hash) DO NOTHING`,
      [chainId, actualTokenId, txHash, trader, isBuy ? 1 : 0, ethAmount, tokenAmount]
    );
  } catch (errTrade) {
    console.warn(`[Indexer:${chainId}] Trade record insert warning:`, errTrade.message);
  }

  // 2. Update real_eth and volume in tokens table
  if (tokenRows && tokenRows.length > 0) {
    let currentEth = parseFloat(tokenRows[0].real_eth) || 0;
    let newEth = isBuy ? (currentEth + ethAmount) : Math.max(0, currentEth - ethAmount);
    let newVolume = (parseFloat(tokenRows[0].volume_24h_usd) || 0) + (ethAmount * nativePrice);

    const isGraduated = newEth >= 2.0 ? 1 : 0;

    await query(
      `UPDATE tokens SET real_eth = ?, volume_24h_usd = ?, is_graduated = ? WHERE id = ? OR curve_address = ?`,
      [newEth, newVolume, isGraduated, actualTokenId, curveAddress]
    );
  }

  // 3. Update OHLCV Candlestick (1 minute bucket)
  const now = new Date(Math.floor(Date.now() / 60000) * 60000).toISOString();
  const priceUsd = (ethAmount / (tokenAmount || 1)) * nativePrice;

  try {
    const existingCandle = await query(
      "SELECT * FROM candles WHERE token_address = ? AND timeframe = '1m' AND bucket_timestamp = ?",
      [actualTokenId, now]
    );

    if (existingCandle && existingCandle.length > 0) {
      const c = existingCandle[0];
      const high = Math.max(c.high_price, priceUsd);
      const low = Math.min(c.low_price, priceUsd);
      const close = priceUsd;
      const vol = c.volume_eth + ethAmount;

      await query(
        `UPDATE candles SET high_price = ?, low_price = ?, close_price = ?, volume_eth = ? WHERE id = ?`,
        [high, low, close, vol, c.id]
      );
    } else {
      await query(
        `INSERT INTO candles (chain_id, token_address, timeframe, open_price, high_price, low_price, close_price, volume_eth, bucket_timestamp)
         VALUES (?, ?, '1m', ?, ?, ?, ?, ?, ?)`,
        [chainId, actualTokenId, priceUsd, priceUsd, priceUsd, priceUsd, ethAmount, now]
      );
    }
  } catch (errCandle) {
    console.warn(`[Indexer:${chainId}] Candle update warning:`, errCandle.message);
  }

  // 4. Broadcast live trade event to WebSockets
  if (broadcast) {
    broadcast({
      type: 'NEW_TRADE',
      chainId,
      trade: {
        chainId,
        tokenAddress: actualTokenId,
        trader,
        isBuy,
        ethAmount,
        tokenAmount,
        txHash,
        time: new Date().toISOString()
      }
    });
  }
}

/**
 * Handle Uniswap v4 Graduation Event
 */
async function handleGraduation(log, broadcast, chain) {
  const { token, uniswapV4Pool } = log.args;
  const chainId = chain ? chain.id : 4663;
  console.log(`🦄 [Indexer:${chainId}] Token ${token} graduated into Uniswap v4 pool: ${uniswapV4Pool}`);

  await query(
    `UPDATE tokens SET is_graduated = 1, uniswap_v4_pool = ? WHERE id = ?`,
    [uniswapV4Pool, token]
  );

  if (broadcast) {
    broadcast({
      type: 'GRADUATED_UNISWAP_V4',
      chainId,
      token,
      uniswapV4Pool
    });
  }
}

/**
 * Start Live Multichain Blockchain Listeners
 */
function startIndexer(broadcastFn) {
  const chains = getChains();
  let activeCount = 0;

  Object.values(chains).forEach((chain) => {
    if (!chain.isLive || !chain.factoryAddress || !chain.rpcUrl) {
      return;
    }

    try {
      const client = createPublicClient({
        transport: http(chain.rpcUrl)
      });

      console.log(`📡 [Indexer:${chain.id}] Watching ${chain.name} Factory (${chain.factoryAddress}) via ${chain.rpcUrl}`);

      client.watchContractEvent({
        address: chain.factoryAddress,
        abi: [EVENT_TOKEN_CREATED],
        onLogs: (logs) => logs.forEach((l) => handleTokenCreated(l, broadcastFn, chain)),
        onError: (err) => console.warn(`⚠️ [Indexer:${chain.id}] Factory watch error:`, err.message)
      });

      client.watchContractEvent({
        abi: [EVENT_PURCHASED, EVENT_SOLD, EVENT_GRADUATED],
        onLogs: (logs) => {
          logs.forEach((l) => {
            if (l.eventName === 'TokensPurchased') handleTradeEvent(l, true, broadcastFn, chain, client);
            if (l.eventName === 'TokensSold') handleTradeEvent(l, false, broadcastFn, chain, client);
            if (l.eventName === 'UniswapV4Graduated') handleGraduation(l, broadcastFn, chain);
          });
        },
        onError: (err) => console.warn(`⚠️ [Indexer:${chain.id}] Curve watch error:`, err.message)
      });

      activeCount++;
    } catch (err) {
      console.warn(`⚠️ [Indexer:${chain.id}] Failed to initialize listener for ${chain.name}:`, err.message);
    }
  });

  if (activeCount > 0) {
    console.log(`✅ [Indexer] Multichain watcher active on ${activeCount} live chain(s).`);
  } else {
    console.log('ℹ️ [Indexer] No live chain factories configured yet. Running in development mode.');
  }
}

module.exports = {
  startIndexer,
  handleTokenCreated,
  handleTradeEvent
};

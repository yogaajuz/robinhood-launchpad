/**
 * Multichain Registry for Robin Pump Backend & Indexer
 * Supports Robinhood Chain (4663), Base (8453), Arbitrum One (42161),
 * BNB Smart Chain (56), Ethereum (1), Polygon (137), and HyperEVM (999)
 */

const fs = require('fs');
const path = require('path');

const OVERRIDES_FILE = path.join(__dirname, 'chain-contracts.json');

const BASE_CHAINS = {
  4663: {
    id: 4663,
    chainIdHex: '0x1237',
    name: 'Robinhood Chain',
    shortName: 'Robinhood',
    nativeSymbol: 'ETH',
    nativePriceUsd: 4200,
    rpcUrl: process.env.ROBINHOOD_RPC_URL || process.env.RPC_URL_4663 || 'https://robinhood-rpc.publicnode.com',
    explorerUrl: 'https://robinhoodchain.blockscout.com',
    factoryAddress: process.env.FACTORY_CONTRACT_ADDRESS || process.env.FACTORY_ADDRESS || process.env.FACTORY_ADDRESS_4663 || '0xD7d41a4E8EA876078227697c1C973fE92a8BCBBa',
    routerAddress: process.env.ROUTER_V4_ADDRESS || process.env.UNISWAP_V4_ROUTER_ADDRESS || process.env.ROUTER_ADDRESS_4663 || '0x00c5fc8CD66B9b0D9C021D2329AEAB05b9aEfB10',
    poolManagerAddress: '0x8366a39cc670b4001a1121b8f6a443a643e40951',
    hookAddress: process.env.V4_HOOK_CONTRACT_ADDRESS || process.env.HOOK_ADDRESS_4663 || '0x3Cb4Cf03EDc87eCF5B74725d8981e110dF67c382'
  },
  8453: {
    id: 8453,
    chainIdHex: '0x2105',
    name: 'Base',
    shortName: 'Base',
    nativeSymbol: 'ETH',
    nativePriceUsd: 3200,
    rpcUrl: process.env.RPC_URL_8453 || 'https://mainnet.base.org',
    explorerUrl: 'https://basescan.org',
    factoryAddress: process.env.FACTORY_ADDRESS_8453 || '',
    routerAddress: process.env.ROUTER_ADDRESS_8453 || '',
    poolManagerAddress: '0x498581fF718922c3f8e6A244956aF099B2652b2b',
    hookAddress: process.env.HOOK_ADDRESS_8453 || ''
  },
  42161: {
    id: 42161,
    chainIdHex: '0xa4b1',
    name: 'Arbitrum One',
    shortName: 'Arbitrum',
    nativeSymbol: 'ETH',
    nativePriceUsd: 3200,
    rpcUrl: process.env.RPC_URL_42161 || 'https://arb1.arbitrum.io/rpc',
    explorerUrl: 'https://arbiscan.io',
    factoryAddress: process.env.FACTORY_ADDRESS_42161 || '',
    routerAddress: process.env.ROUTER_ADDRESS_42161 || '',
    poolManagerAddress: '0x360E68faCcca8cA495c1B759Fd9EEe466db9FB32',
    hookAddress: process.env.HOOK_ADDRESS_42161 || ''
  },
  56: {
    id: 56,
    chainIdHex: '0x38',
    name: 'BNB Smart Chain',
    shortName: 'BSC',
    nativeSymbol: 'BNB',
    nativePriceUsd: 600,
    rpcUrl: process.env.RPC_URL_56 || 'https://bsc-dataseed.binance.org',
    explorerUrl: 'https://bscscan.com',
    factoryAddress: process.env.FACTORY_ADDRESS_56 || '0xcb12ccA51EBe82b7944a449F84C1e9B1Cc9376d3',
    routerAddress: process.env.ROUTER_ADDRESS_56 || '0x3E074117cBfb373ed828e26e62010954A7B6eaeD',
    poolManagerAddress: '0x28e2Ea090877bF75740558f6BFB36A5ffeE9e9dF',
    hookAddress: process.env.HOOK_ADDRESS_56 || ''
  },
  1: {
    id: 1,
    chainIdHex: '0x1',
    name: 'Ethereum Mainnet',
    shortName: 'Ethereum',
    nativeSymbol: 'ETH',
    nativePriceUsd: 3200,
    rpcUrl: process.env.RPC_URL_1 || 'https://ethereum-rpc.publicnode.com',
    explorerUrl: 'https://etherscan.io',
    factoryAddress: process.env.FACTORY_ADDRESS_1 || '',
    routerAddress: process.env.ROUTER_ADDRESS_1 || '',
    poolManagerAddress: '0x000000000004444c5dc75cB358380D2e3dE08A90',
    hookAddress: process.env.HOOK_ADDRESS_1 || ''
  },
  137: {
    id: 137,
    chainIdHex: '0x89',
    name: 'Polygon',
    shortName: 'Polygon',
    nativeSymbol: 'POL',
    nativePriceUsd: 0.5,
    rpcUrl: process.env.RPC_URL_137 || 'https://polygon-bor-rpc.publicnode.com',
    explorerUrl: 'https://polygonscan.com',
    factoryAddress: process.env.FACTORY_ADDRESS_137 || '',
    routerAddress: process.env.ROUTER_ADDRESS_137 || '',
    poolManagerAddress: '0x67366782805870060151383F4BbFF9daB53e5cD6',
    hookAddress: process.env.HOOK_ADDRESS_137 || ''
  },
  999: {
    id: 999,
    chainIdHex: '0x3e7',
    name: 'HyperEVM',
    shortName: 'HyperEVM',
    nativeSymbol: 'HYPE',
    nativePriceUsd: 25,
    rpcUrl: process.env.RPC_URL_999 || 'https://rpc.hyperliquid.xyz/evm',
    explorerUrl: 'https://hyperevmscan.io',
    factoryAddress: process.env.FACTORY_ADDRESS_999 || '',
    routerAddress: process.env.ROUTER_ADDRESS_999 || '',
    poolManagerAddress: '',
    hookAddress: process.env.HOOK_ADDRESS_999 || ''
  }
};

function loadOverrides() {
  try {
    if (fs.existsSync(OVERRIDES_FILE)) {
      const raw = fs.readFileSync(OVERRIDES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    }
  } catch (e) {
    console.warn('⚠️ [Chains] Could not read chain-contracts.json:', e.message);
  }
  return {};
}

function getChains() {
  const overrides = loadOverrides();
  const merged = {};
  Object.keys(BASE_CHAINS).forEach((cid) => {
    const base = BASE_CHAINS[cid];
    const ov = overrides[cid] || {};
    const factoryAddress = ov.factoryAddress || base.factoryAddress || '';
    const routerAddress = ov.routerAddress || base.routerAddress || '';
    const hookAddress = ov.hookAddress || base.hookAddress || '';
    const poolManagerAddress = ov.poolManagerAddress || base.poolManagerAddress || '';
    const isLive = Boolean(factoryAddress && /^0x[a-fA-F0-9]{40}$/.test(factoryAddress) && factoryAddress !== '0x0000000000000000000000000000000000000000');

    merged[cid] = {
      ...base,
      factoryAddress,
      routerAddress,
      hookAddress,
      poolManagerAddress,
      isLive
    };
  });
  return merged;
}

function getChain(chainId) {
  const chains = getChains();
  return chains[String(chainId)] || chains['4663'];
}

function saveChainContracts(chainId, { factoryAddress, routerAddress, hookAddress, poolManagerAddress }) {
  const cid = String(chainId || 4663);
  const overrides = loadOverrides();
  overrides[cid] = {
    ...(overrides[cid] || {}),
    ...(factoryAddress ? { factoryAddress } : {}),
    ...(routerAddress ? { routerAddress } : {}),
    ...(hookAddress ? { hookAddress } : {}),
    ...(poolManagerAddress ? { poolManagerAddress } : {}),
    updatedAt: new Date().toISOString()
  };
  fs.writeFileSync(OVERRIDES_FILE, JSON.stringify(overrides, null, 2), 'utf8');
  return getChain(cid);
}

module.exports = {
  getChains,
  getChain,
  saveChainContracts
};

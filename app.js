/**
 * Robin Pump - Multichain Fair Launchpad Core
 * Supports Robinhood Chain (4663), Base (8453), Arbitrum One (42161),
 * BNB Smart Chain (56), Ethereum (1), Polygon (137), and HyperEVM (999)
 */

const CHAIN_STORAGE_KEY = 'robinpump_active_chain_id';
const CHAIN_OVERRIDES_STORAGE_KEY = 'robinpump_chain_contract_overrides';

const SUPPORTED_CHAINS = {
  4663: {
    id: 4663,
    chainId: '0x1237',
    chainName: 'Robinhood Chain',
    shortName: 'Robinhood',
    icon: '🪶',
    color: '#00C805',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    nativePriceUsd: 4200,
    rpcUrls: ['https://robinhood-rpc.publicnode.com', 'https://rpc-robinhood.blockmachine.io', 'https://rpc-robinhood.globalstake.io'],
    blockExplorerUrls: ['https://robinhoodchain.blockscout.com'],
    explorerName: 'Blockscout',
    factoryAddress: '0xD7d41a4E8EA876078227697c1C973fE92a8BCBBa',
    routerAddress: '0x00c5fc8CD66B9b0D9C021D2329AEAB05b9aEfB10',
    poolManagerAddress: '0x8366a39cc670b4001a1121b8f6a443a643e40951',
    hookAddress: '0x3Cb4Cf03EDc87eCF5B74725d8981e110dF67c382',
    bitgetChainKey: '4663',
    defaultCreationFee: '0.005'
  },
  8453: {
    id: 8453,
    chainId: '0x2105',
    chainName: 'Base',
    shortName: 'Base',
    icon: '🔵',
    color: '#0052FF',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    nativePriceUsd: 3200,
    rpcUrls: ['https://mainnet.base.org', 'https://base-rpc.publicnode.com'],
    blockExplorerUrls: ['https://basescan.org'],
    explorerName: 'BaseScan',
    factoryAddress: '',
    routerAddress: '',
    poolManagerAddress: '0x498581fF718922c3f8e6A244956aF099B2652b2b',
    hookAddress: '',
    bitgetChainKey: 'base',
    defaultCreationFee: '0.005'
  },
  42161: {
    id: 42161,
    chainId: '0xa4b1',
    chainName: 'Arbitrum One',
    shortName: 'Arbitrum',
    icon: '🔷',
    color: '#28A0F0',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    nativePriceUsd: 3200,
    rpcUrls: ['https://arb1.arbitrum.io/rpc', 'https://arbitrum-one-rpc.publicnode.com'],
    blockExplorerUrls: ['https://arbiscan.io'],
    explorerName: 'Arbiscan',
    factoryAddress: '',
    routerAddress: '',
    poolManagerAddress: '0x360E68faCcca8cA495c1B759Fd9EEe466db9FB32',
    hookAddress: '',
    bitgetChainKey: 'arbitrum',
    defaultCreationFee: '0.005'
  },
  56: {
    id: 56,
    chainId: '0x38',
    chainName: 'BNB Smart Chain',
    shortName: 'BSC',
    icon: '🟡',
    color: '#F0B90B',
    nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
    nativePriceUsd: 600,
    rpcUrls: ['https://bsc-dataseed.binance.org', 'https://bsc-rpc.publicnode.com'],
    blockExplorerUrls: ['https://bscscan.com'],
    explorerName: 'BscScan',
    factoryAddress: '0xcb12ccA51EBe82b7944a449F84C1e9B1Cc9376d3',
    routerAddress: '0x3E074117cBfb373ed828e26e62010954A7B6eaeD',
    poolManagerAddress: '0x28e2Ea090877bF75740558f6BFB36A5ffeE9e9dF',
    hookAddress: '',
    bitgetChainKey: 'bnb',
    defaultCreationFee: '0.02'
  },
  1: {
    id: 1,
    chainId: '0x1',
    chainName: 'Ethereum Mainnet',
    shortName: 'Ethereum',
    icon: '💎',
    color: '#627EEA',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    nativePriceUsd: 3200,
    rpcUrls: ['https://ethereum-rpc.publicnode.com', 'https://eth.llamarpc.com'],
    blockExplorerUrls: ['https://etherscan.io'],
    explorerName: 'Etherscan',
    factoryAddress: '',
    routerAddress: '',
    poolManagerAddress: '0x000000000004444c5dc75cB358380D2e3dE08A90',
    hookAddress: '',
    bitgetChainKey: 'eth',
    defaultCreationFee: '0.005'
  },
  137: {
    id: 137,
    chainId: '0x89',
    chainName: 'Polygon',
    shortName: 'Polygon',
    icon: '🟣',
    color: '#8247E5',
    nativeCurrency: { name: 'POL', symbol: 'POL', decimals: 18 },
    nativePriceUsd: 0.5,
    rpcUrls: ['https://polygon-bor-rpc.publicnode.com', 'https://polygon-rpc.com'],
    blockExplorerUrls: ['https://polygonscan.com'],
    explorerName: 'PolygonScan',
    factoryAddress: '',
    routerAddress: '',
    poolManagerAddress: '0x67366782805870060151383F4BbFF9daB53e5cD6',
    hookAddress: '',
    bitgetChainKey: 'matic',
    defaultCreationFee: '5'
  },
  999: {
    id: 999,
    chainId: '0x3e7',
    chainName: 'HyperEVM',
    shortName: 'HyperEVM',
    icon: '⚡',
    color: '#97FCE4',
    nativeCurrency: { name: 'HYPE', symbol: 'HYPE', decimals: 18 },
    nativePriceUsd: 25,
    rpcUrls: ['https://rpc.hyperliquid.xyz/evm'],
    blockExplorerUrls: ['https://hyperevmscan.io'],
    explorerName: 'HyperEVMScan',
    factoryAddress: '',
    routerAddress: '',
    poolManagerAddress: '',
    hookAddress: '',
    bitgetChainKey: '999',
    defaultCreationFee: '0.2'
  }
};

// Apply any locally saved contract overrides (e.g., from deploy.html or manual Config)
function loadSavedChainOverrides() {
  try {
    const raw = localStorage.getItem(CHAIN_OVERRIDES_STORAGE_KEY);
    if (!raw) return;
    const overrides = JSON.parse(raw);
    Object.keys(overrides).forEach((cid) => {
      const target = SUPPORTED_CHAINS[Number(cid)];
      if (!target) return;
      const o = overrides[cid];
      if (o.factoryAddress && /^0x[a-fA-F0-9]{40}$/.test(o.factoryAddress)) target.factoryAddress = o.factoryAddress;
      if (o.routerAddress && /^0x[a-fA-F0-9]{40}$/.test(o.routerAddress)) target.routerAddress = o.routerAddress;
      if (o.hookAddress && /^0x[a-fA-F0-9]{40}$/.test(o.hookAddress)) target.hookAddress = o.hookAddress;
      if (o.poolManagerAddress && /^0x[a-fA-F0-9]{40}$/.test(o.poolManagerAddress)) target.poolManagerAddress = o.poolManagerAddress;
    });
  } catch (e) {}
}
loadSavedChainOverrides();

const VISIBLE_CHAIN_IDS = [4663, 56];

function resolveInitialChainId() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramChain = Number(params.get('chain'));
    if (paramChain && VISIBLE_CHAIN_IDS.includes(paramChain) && SUPPORTED_CHAINS[paramChain]) {
      localStorage.setItem(CHAIN_STORAGE_KEY, String(paramChain));
      return paramChain;
    }
    const saved = Number(localStorage.getItem(CHAIN_STORAGE_KEY));
    if (saved && VISIBLE_CHAIN_IDS.includes(saved) && SUPPORTED_CHAINS[saved]) return saved;
  } catch (e) {}
  return 4663;
}

let ACTIVE_CHAIN_ID = resolveInitialChainId();
const RH_MAINNET_CONFIG = SUPPORTED_CHAINS[4663];
let RH_CHAIN_CONFIG = SUPPORTED_CHAINS[ACTIVE_CHAIN_ID];

// Active Chain Smart Contract References (updated dynamically on chain switch)
let FACTORY_CONTRACT_ADDRESS = RH_CHAIN_CONFIG.factoryAddress || '';
let V4_ROUTER_ADDRESS = RH_CHAIN_CONFIG.routerAddress || '';
let UNISWAP_V4_POOL_MANAGER = RH_CHAIN_CONFIG.poolManagerAddress || '';
let V4_HOOK_CONTRACT_ADDRESS = RH_CHAIN_CONFIG.hookAddress || '';

function getActiveChain() {
  return SUPPORTED_CHAINS[ACTIVE_CHAIN_ID] || SUPPORTED_CHAINS[4663];
}

function getNativeSymbol() {
  return (getActiveChain().nativeCurrency && getActiveChain().nativeCurrency.symbol) || 'ETH';
}

function getExplorerBaseUrl(chainId = ACTIVE_CHAIN_ID) {
  const c = SUPPORTED_CHAINS[chainId] || getActiveChain();
  return (c.blockExplorerUrls && c.blockExplorerUrls[0]) || 'https://robinhoodchain.blockscout.com';
}

function getExplorerUrl(type, value, chainId = ACTIVE_CHAIN_ID) {
  const base = getExplorerBaseUrl(chainId).replace(/\/$/, '');
  if (!value) return base;
  return `${base}/${type}/${value}`;
}

function getBitgetSwapUrl(tokenAddr, chainId = ACTIVE_CHAIN_ID) {
  const c = SUPPORTED_CHAINS[chainId] || getActiveChain();
  const key = c.bitgetChainKey || String(c.id);
  return `https://web3.bitget.com/en/swap?chain=${encodeURIComponent(key)}&outputCurrency=${tokenAddr}`;
}

function isChainFactoryConfigured(chainId = ACTIVE_CHAIN_ID) {
  const c = SUPPORTED_CHAINS[chainId];
  return Boolean(c && c.factoryAddress && /^0x[a-fA-F0-9]{40}$/.test(c.factoryAddress) && c.factoryAddress !== '0x0000000000000000000000000000000000000000');
}

function getChainTokensCacheKey(chainId = ACTIVE_CHAIN_ID) {
  return chainId === 4663 ? 'rh_mainnet_tokens_cache' : `robinpump_tokens_cache_${chainId}`;
}

function getWalletChainParams(chain = getActiveChain()) {
  return {
    chainId: chain.chainId,
    chainName: chain.chainName,
    nativeCurrency: chain.nativeCurrency,
    rpcUrls: chain.rpcUrls,
    blockExplorerUrls: chain.blockExplorerUrls
  };
}

function renderChainSelector() {
  const chain = getActiveChain();
  const isLive = isChainFactoryConfigured(chain.id);

  const dotEl = document.getElementById('chainSelectorDot');
  const iconEl = document.getElementById('chainSelectorIcon');
  const nameEl = document.getElementById('chainSelectorName');
  const deployLinkEl = document.getElementById('chainDropdownDeployLink');

  if (dotEl) {
    dotEl.className = `w-2 h-2 rounded-full shrink-0 ${isLive ? 'bg-[#00C805]' : 'bg-amber-400'}`;
  }
  if (iconEl) iconEl.innerText = chain.icon;
  if (nameEl) nameEl.innerText = chain.shortName;
  if (deployLinkEl) deployLinkEl.href = `deploy.html?chain=${chain.id}`;

  const listEl = document.getElementById('chainDropdownList');
  if (!listEl) return;

  const orderedIds = VISIBLE_CHAIN_IDS;
  listEl.innerHTML = orderedIds.map((cid) => {
    const c = SUPPORTED_CHAINS[cid];
    const active = cid === ACTIVE_CHAIN_ID;
    const live = isChainFactoryConfigured(cid);
    return `
      <button type="button" onclick="switchActiveChain(${cid})" class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left transition cursor-pointer ${active ? 'bg-[#00C805]/15 border border-[#00C805]/40 text-white' : 'hover:bg-[#161D2B] border border-transparent text-gray-300'}">
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-base leading-none shrink-0">${c.icon}</span>
          <div class="min-w-0">
            <div class="text-xs font-bold truncate ${active ? 'text-[#00C805]' : 'text-white'}">${c.chainName}</div>
            <div class="text-[10px] text-gray-400 font-mono">ID ${c.id} • ${c.nativeCurrency.symbol}</div>
          </div>
        </div>
        <span class="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full ${live ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-300 border border-amber-500/25'}">
          ${live ? 'LIVE' : 'SETUP'}
        </span>
      </button>
    `;
  }).join('');
}

function toggleChainDropdown(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById('chainDropdownMenu');
  if (!menu) return;
  document.querySelectorAll('.native-symbol-text').forEach((el) => {
    el.innerText = sym;
  });

  if (typeof setSwapMode === 'function') {
    setSwapMode(typeof swapMode !== 'undefined' ? swapMode : 'buy');
  }

  renderChainSelector();
  menu.classList.toggle('hidden');
}

document.addEventListener('click', (e) => {
  const wrapper = document.getElementById('chainSelectorWrapper');
  const menu = document.getElementById('chainDropdownMenu');
  if (wrapper && menu && !wrapper.contains(e.target)) {
    menu.classList.add('hidden');
  }
});

function updateChainUIElements() {
  const chain = getActiveChain();
  const sym = getNativeSymbol();
  const isLive = isChainFactoryConfigured(chain.id);

  const tagline = document.getElementById('headerChainTagline');
  if (tagline) {
    tagline.innerText = `Multichain Fair-Launch Protocol • ${chain.chainName}`;
  }

  const modalLabel = document.getElementById('createModalChainLabel');
  if (modalLabel) {
    modalLabel.innerHTML = `<span class="w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-400' : 'bg-amber-400'} animate-pulse"></span> ${chain.chainName} (Chain ${chain.id})`;
  }

  const gradTarget = document.getElementById('createModalGradTarget');
  if (gradTarget) {
    gradTarget.innerText = `2.00 ${sym} Target → Uniswap v4`;
  }

  const successBadge = document.getElementById('successModalChainBadge');
  if (successBadge) {
    successBadge.innerText = chain.chainName;
  }

  const banner = document.getElementById('chainNotDeployedBanner');
  if (banner) {
    if (isLive) {
      banner.classList.add('hidden');
    } else {
      banner.classList.remove('hidden');
      const n1 = document.getElementById('chainBannerName');
      const n2 = document.getElementById('chainBannerName2');
      const btn = document.getElementById('chainBannerDeployBtn');
      if (n1) n1.innerText = chain.chainName;
      if (n2) n2.innerText = `${chain.chainName} (Chain ID ${chain.id})`;
      if (btn) btn.href = `deploy.html?chain=${chain.id}`;
    }
  }

  document.querySelectorAll('.native-symbol-text').forEach((el) => {
    el.innerText = sym;
  });

  if (typeof setSwapMode === 'function') {
    setSwapMode(typeof swapMode !== 'undefined' ? swapMode : 'buy');
  }

  renderChainSelector();
}

function promptCustomFactoryAddress() {
  const chain = getActiveChain();
  const current = chain.factoryAddress || '';
  const input = prompt(
    `Enter deployed Factory contract address for ${chain.chainName} (Chain ID ${chain.id}):\n\nLeave blank to clear.`,
    current
  );
  if (input === null) return;
  const trimmed = input.trim();
  if (trimmed && !/^0x[a-fA-F0-9]{40}$/.test(trimmed)) {
    alert('Invalid EVM contract address. Must start with 0x and be 42 characters.');
    return;
  }
  try {
    const raw = localStorage.getItem(CHAIN_OVERRIDES_STORAGE_KEY);
    const overrides = raw ? JSON.parse(raw) : {};
    overrides[chain.id] = { ...(overrides[chain.id] || {}), factoryAddress: trimmed };
    localStorage.setItem(CHAIN_OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
    chain.factoryAddress = trimmed;
    FACTORY_CONTRACT_ADDRESS = trimmed;
    updateChainUIElements();
    switchActiveChain(chain.id, { skipWalletPrompt: true });
  } catch (e) {
    console.warn('Could not save chain override:', e);
  }
}

let activeChainSwitchSeq = 0;

async function syncWalletToActiveChain(chain, seq) {
  if (!userWallet || !userWallet.connected || !window.ethereum) return;
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: chain.chainId }]
    });
  } catch (switchError) {
    const isUnrecognized =
      switchError.code === 4902 ||
      switchError?.data?.originalError?.code === 4902 ||
      (switchError.message && /unrecognized chain|not been added|unknown chain/i.test(switchError.message));
    if (isUnrecognized) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [getWalletChainParams(chain)]
        });
      } catch (addErr) {
        console.warn('Could not add chain to wallet:', addErr);
      }
    } else {
      console.warn('Wallet chain switch declined or failed:', switchError);
    }
  }
  if (seq !== activeChainSwitchSeq) return;
  try {
    browserProvider = new ethers.BrowserProvider(window.ethereum);
    browserSigner = await browserProvider.getSigner();
    await refreshUserWalletData();
    if (seq === activeChainSwitchSeq) {
      renderHeader();
      if (typeof setSwapMode === 'function') {
        setSwapMode(typeof swapMode !== 'undefined' ? swapMode : 'buy');
      }
    }
  } catch (e) {}
}

async function switchActiveChain(newChainId, options = {}) {
  const cid = Number(newChainId);
  const chain = SUPPORTED_CHAINS[cid];
  if (!chain) return;

  const seq = ++activeChainSwitchSeq;

  const menu = document.getElementById('chainDropdownMenu');
  if (menu) menu.classList.add('hidden');

  ACTIVE_CHAIN_ID = cid;
  RH_CHAIN_CONFIG = chain;
  FACTORY_CONTRACT_ADDRESS = chain.factoryAddress || '';
  V4_ROUTER_ADDRESS = chain.routerAddress || '';
  UNISWAP_V4_POOL_MANAGER = chain.poolManagerAddress || '';
  V4_HOOK_CONTRACT_ADDRESS = chain.hookAddress || '';

  if (typeof AMM_PARAMS !== 'undefined' && chain.nativePriceUsd) {
    AMM_PARAMS.ETH_PRICE_USD = chain.nativePriceUsd;
  }
  if (typeof ethUsdPrice !== 'undefined' && chain.nativePriceUsd) {
    ethUsdPrice = chain.nativePriceUsd;
  }

  try {
    localStorage.setItem(CHAIN_STORAGE_KEY, String(cid));
  } catch (e) {}

  // Update URL query param cleanly without reloading
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('chain', String(cid));
    window.history.replaceState({}, '', url.toString());
  } catch (e) {}

  // Re-initialize read-only RPC provider for the selected chain
  try {
    if (typeof ethers !== 'undefined' && ethers.JsonRpcProvider) {
      rpcProvider = new ethers.JsonRpcProvider(chain.rpcUrls[0]);
    }
  } catch (e) {
    console.warn('Could not switch rpcProvider:', e);
  }

  // Immediately update UI & reset token list so switching is instant (never blocked by wallet/RPC)
  window.onChainTotalLaunches = 0;
  tokens = cid === 4663 ? [...DEFAULT_ROBINHOOD_TOKENS] : [];
  try {
    const cached = localStorage.getItem(getChainTokensCacheKey(cid));
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        tokens = parsed;
      }
    }
  } catch (e) {}

  activeToken = tokens[0] || null;
  updateChainUIElements();
  renderHeader();
  renderKothBanner();
  renderTokenGrid();
  if (activeToken) {
    renderTerminal();
    drawChart();
  }
  updatePlatformStats();

  // Prompt wallet switch asynchronously so the UI never hangs waiting for MetaMask/Bitget
  if (!options.skipWalletPrompt && userWallet && userWallet.connected && window.ethereum) {
    syncWalletToActiveChain(chain, seq);
  }

  // Reload chain-scoped backend & on-chain data in background
  if (isBackendConnected) {
    await fetchTokensFromDb();
  }
  if (seq !== activeChainSwitchSeq) return;
  await fetchOnChainTokens();
  if (seq !== activeChainSwitchSeq) return;
  updatePlatformStats();
}

// Full Smart Contract ABIs for On-Chain Interactions
const V4_HOOK_ABI = [
  "function buyTokens(tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks) key, uint256 minTokensOut) external payable returns (uint256 tokensOut)",
  "function sellTokens(tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks) key, uint256 tokenAmount, uint256 minEthOut) external returns (uint256 ethOut)",
  "function claimHolderDividends(bytes32 poolId) external",
  "function getTokensOutForEth(bytes32 poolId, uint256 ethIn) external view returns (uint256 tokensOut, uint256 protocolFee, uint256 creatorFee, uint256 holderFee)",
  "function getEthOutForTokens(bytes32 poolId, uint256 tokensIn) external view returns (uint256 ethOut, uint256 protocolFee, uint256 creatorFee, uint256 holderFee)",
  "function curves(bytes32 poolId) external view returns (address token, address creator, uint256 creatorTaxBps, uint256 holderTaxBps, uint256 realEthReserve, uint256 tokenReserve, bool isGraduated, uint256 accEthPerShare, uint256 totalHolderRewardsDistributed)",
  "function poolManager() external view returns (address)",
  "function protocolFeeRecipient() external view returns (address)",
  "event BondingCurveInitialized(bytes32 indexed poolId, address indexed token, address indexed creator, uint256 creatorTaxBps, uint256 holderTaxBps)",
  "event CurveSwapExecuted(bytes32 indexed poolId, address indexed trader, bool isBuy, uint256 ethAmount, uint256 tokenAmount, uint256 protocolFee, uint256 creatorFee, uint256 holderFee)",
  "event GraduatedToUniswapV4(bytes32 indexed poolId, address indexed token, uint256 totalEth, uint256 totalTokens)"
];
const FACTORY_ABI = [
  "function createToken(string name, string symbol, string metadataUri, uint256 creatorTaxBps, uint256 holderTaxBps) external payable returns (address tokenAddress, address curveAddress)",
  "function totalLaunches() external view returns (uint256)",
  "function creationFee() external view returns (uint256)",
  "function setCreationFee(uint256 _newFee) external",
  "function feeRecipient() external view returns (address)",
  "function allCurves(uint256 index) external view returns (address)",
  "function tokenToCurve(address token) external view returns (address)",
  "function curveToToken(address curve) external view returns (address)",
  "event TokenCreated(address indexed tokenAddress, address indexed curveAddress, address indexed creator, string name, string symbol, string metadataUri, uint256 creatorTaxBps, uint256 holderTaxBps, uint256 creationFeePaid, uint256 timestamp)"
];

const BONDING_CURVE_ABI = [
  "function buyTokens(uint256 minTokensExpected) external payable",
  "function sellTokens(uint256 tokensIn, uint256 minEthExpected) external",
  "function claimHolderRewards() external",
  "function realEthReserve() external view returns (uint256)",
  "function tokenReserve() external view returns (uint256)",
  "function isGraduated() external view returns (bool)",
  "function creatorTaxBps() external view returns (uint256)",
  "function holderTaxBps() external view returns (uint256)",
  "function token() external view returns (address)",
  "function creator() external view returns (address)",
  "function claimableRewards(address holder) external view returns (uint256)",
  "function getPendingHolderRewards(address account) external view returns (uint256)",
  "function getTokensOutForEth(uint256 ethIn) external view returns (uint256 tokensOut, uint256 protocolFee, uint256 creatorFee, uint256 holderFee)",
  "function getEthOutForTokens(uint256 tokensIn) external view returns (uint256 netEthOut, uint256 protocolFee, uint256 creatorFee, uint256 holderFee)",
  "event TokensPurchased(address indexed buyer, uint256 ethPaid, uint256 tokensReceived, uint256 protocolFee, uint256 creatorTax, uint256 holderTax)",
  "event TokensSold(address indexed seller, uint256 tokensIn, uint256 ethReturned, uint256 protocolFee, uint256 creatorTax, uint256 holderTax)",
  "event HolderRewardClaimed(address indexed holder, uint256 ethAmount)",
  "event UniswapV4Graduated(address indexed token, uint256 ethGraduated, uint256 tokensGraduated, address uniswapV4Pool)"
];

const ERC20_ABI = [
  "function name() external view returns (string)",
  "function symbol() external view returns (string)",
  "function decimals() external view returns (uint8)",
  "function totalSupply() external view returns (uint256)",
  "function balanceOf(address account) external view returns (uint256)",
  "function allowance(address owner, address spender) external view returns (uint256)",
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function transfer(address to, uint256 amount) external returns (bool)"
];

const AMM_PARAMS = {
  TOTAL_SUPPLY: 1_000_000_000,
  TOKENS_FOR_CURVE: 800_000_000,
  TOKENS_FOR_DEX: 200_000_000,
  VIRTUAL_ETH: 0.5,             // Calibrated for 2.0 ETH target
  GRADUATION_ETH_TARGET: 2.0,   // Exactly 2 ETH target
  PROTOCOL_FEE_PERCENT: 0.01,   // 1%
  INITIAL_K: 0.5 * 800_000_000, // 400,000,000
  ETH_PRICE_USD: 4200
};

// Dynamic URL detection: Works automatically on localhost AND on live cloud hosting!
const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const BACKEND_API_URL = isLocalhost ? 'http://localhost:3001/api' : `${window.location.origin}/api`;
const WS_URL = isLocalhost
  ? 'ws://localhost:3001'
  : `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}`;

let isBackendConnected = false;
let wsClient = null;

// Web3 Provider & Signer References
let browserProvider = null;
let browserSigner = null;

// Universal On-Chain RPC Provider for Robinhood Chain Mainnet
let rpcProvider = null;
try {
  if (typeof ethers !== 'undefined' && ethers.JsonRpcProvider) {
    rpcProvider = new ethers.JsonRpcProvider(RH_CHAIN_CONFIG.rpcUrls[0]);
  }
} catch (e) {
  console.warn("Could not initialize global rpcProvider:", e);
}

// --- Live On-Chain Tokens on Robinhood Chain Mainnet ---
let tokens = [
  {
    id: "0x7Ad937A5f1c33E1b6B3761381Ac93D76C0c39BfC",
    address: "0x7Ad937A5f1c33E1b6B3761381Ac93D76C0c39BfC",
    curveAddress: "0xf548ae015fcCE6AeA58705b2853347a5D9ec6654",
    ticker: "YDOGS",
    name: "Yellow Dogs",
    description: "Newly launched on Robinhood Chain",
    icon: "https://gateway.pinata.cloud/ipfs/bafybeieqi7ggpx7l4jwpktsxk7ertrnvirujpgpoffj3fjyg5kqxhviaru",
    creator: "0xe14482e488A7Cee514fbB7Ac99D323a9070e90C8",
    rawCreator: "0xe14482e488A7Cee514fbB7Ac99D323a9070e90C8",
    creatorAddress: "0xe14482e488a7cee514fbb7ac99d323a9070e90c8",
    createdAgo: "Just now",
    realEth: 0.0,
    tokensLeft: 800000000,
    priceEth: 0.000000000625,
    marketCapUsd: 0,
    change24h: 0.0,
    volume24hUsd: 0,
    graduated: false,
    creatorTax: 3.0,
    holderTax: 1.0,
    website: null,
    twitter: null,
    telegram: null,
    youtube: null,
    discord: null,
    history: [0.0]
  },
  {
    id: "0xaB00706959E9e958b74E818319a4FB4dB96e61c7",
    address: "0xaB00706959E9e958b74E818319a4FB4dB96e61c7",
    curveAddress: "0xde6dA779f568C12e376be58A0d7281e5EeFde2Ca",
    ticker: "SAMPI",
    name: "Sampi metaluh",
    description: "Newly launched on Robinhood Chain",
    icon: "https://gateway.pinata.cloud/ipfs/bafybeieqi7ggpx7l4jwpktsxk7ertrnvirujpgpoffj3fjyg5kqxhviaru",
    creator: "0x3b2cB0805eeEB947ae2649a5534065049d16bcb9",
    rawCreator: "0x3b2cB0805eeEB947ae2649a5534065049d16bcb9",
    creatorAddress: "0x3b2cb0805eeeb947ae2649a5534065049d16bcb9",
    createdAgo: "1d ago",
    realEth: 0.000096,
    tokensLeft: 799846400,
    priceEth: 0.000000000625,
    marketCapUsd: 2100,
    change24h: 12.0,
    volume24hUsd: 403,
    graduated: false,
    creatorTax: 2.0,
    holderTax: 0.0,
    website: null,
    twitter: null,
    telegram: null,
    youtube: null,
    discord: null,
    history: [0.000096]
  },
  {
    id: "0x60F5E4F14aCa10921626201ECA1f2EDeaF9D16C0",
    address: "0x60F5E4F14aCa10921626201ECA1f2EDeaF9D16C0",
    curveAddress: "0xE9aD3f3A8c9807EE041410c9BAdD36b67Cfc5C5E",
    ticker: "SCAT",
    name: "Smille Cat",
    description: "Newly launched on Robinhood Chain",
    icon: "https://gateway.pinata.cloud/ipfs/bafybeih3crzhlp5xpywjo5vetg2nhomvxcngr2o2vhepuizw7ks3a34dsi",
    creator: "0x3b2cB0805eeEB947ae2649a5534065049d16bcb9",
    rawCreator: "0x3b2cB0805eeEB947ae2649a5534065049d16bcb9",
    creatorAddress: "0x3b2cb0805eeeb947ae2649a5534065049d16bcb9",
    createdAgo: "2d ago",
    realEth: 0.0,
    tokensLeft: 800000000,
    priceEth: 0.000000000625,
    marketCapUsd: 0,
    change24h: 0.0,
    volume24hUsd: 0,
    graduated: false,
    creatorTax: 2.0,
    holderTax: 0.0,
    website: null,
    twitter: null,
    telegram: null,
    youtube: null,
    discord: null,
    history: [0.0]
  }
];

const DEFAULT_ROBINHOOD_TOKENS = tokens.map(t => ({ ...t, chainId: 4663 }));
if (ACTIVE_CHAIN_ID !== 4663) {
  tokens = [];
}

// --- State Variables ---
let activeToken = tokens[0] || null;
let activeTab = "latest";
let currentView = "explore";
let ethUsdPrice = getActiveChain().nativePriceUsd || 4200;
let uploadedLogoDataUrl = null;
let uploadedLogoFileRaw = null;
let preUploadedServerUrl = null;

// User Wallet initialized to REAL unauthenticated state (Zero fake balance!)
let userWallet = {
  connected: false,
  address: null,
  balanceEth: 0.0,
  holdings: {},
  claimableRewardsEth: {}
};

let tokenTradesMap = {};
const defaultMockTrades = {};
let recentTrades = [];

let comments = [
  { user: "0x742d...44e", text: "Robinhood Chain gas is under 0.0001 ETH, super fast L2! ⚡", time: "5m ago", avatar: "🏹" },
  { user: "0x892a...12c", text: "2.0 ETH target makes graduation super fast into Uniswap v4.", time: "12m ago", avatar: "🦄" },
  { user: "0x19a2...99f", text: "Reflection dividends are sent straight in native ETH.", time: "25m ago", avatar: "💎" }
];

// Default Token Logo Placeholder (Decentralized IPFS)
const DEFAULT_TOKEN_LOGO = "https://gateway.pinata.cloud/ipfs/bafybeieqi7ggpx7l4jwpktsxk7ertrnvirujpgpoffj3fjyg5kqxhviaru";

// --- HTML Escaping & Formatting Helpers ---
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
const escapeHTML = escapeHtml;

function formatShortAddress(addr, chars = 4) {
  if (!addr || typeof addr !== 'string') return '';
  if (addr.length <= chars * 2 + 2) return addr;
  return addr.slice(0, chars + 2) + '...' + addr.slice(-chars);
}

function copyContractAddress(addr, event, btnElement) {
  if (event) event.stopPropagation();
  if (!addr) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(addr).then(() => {
      if (btnElement) {
        const originalHtml = btnElement.innerHTML;
        btnElement.innerHTML = `<span class="text-[#00C805] font-bold text-[8px]">COPIED</span>`;
        setTimeout(() => {
          btnElement.innerHTML = originalHtml;
        }, 1500);
      }
    }).catch(() => {
      prompt("Token Contract:", addr);
    });
  } else {
    prompt("Token Contract:", addr);
  }
}

function renderTokenContractUnderLogoHtml(token, isTerminal = false) {
  if (!token) return '';
  const addr = (token.address && token.address.startsWith("0x")) ? token.address : (token.id && token.id.startsWith("0x") ? token.id : null);
  if (!addr) return '';
  const shortAddr = formatShortAddress(addr, 3); // e.g. 0x7Ad...9BfC

  return `
    <div class="mt-1 flex items-center justify-center gap-1 text-[9px] font-mono text-gray-400 hover:text-white transition bg-[#121721] px-1.5 py-0.5 rounded border border-gray-800 shadow-sm" onclick="event.stopPropagation();" title="Smart Contract: ${addr}">
      <a href="${getExplorerUrl('address', addr)}" target="_blank" rel="noopener noreferrer" class="hover:text-[#00C805] hover:underline flex items-center gap-0.5">
        <span>${shortAddr}</span>
        <span class="text-[8px] opacity-70">↗</span>
      </a>
      <button type="button" onclick="copyContractAddress('${addr}', event, this)" class="text-gray-500 hover:text-[#00C805] transition cursor-pointer p-0.5" title="Copy Contract Address">
        <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
      </button>
      <button type="button" onclick="addTokenToWallet('${addr}', '${escapeHtml(token.ticker)}', 18, '${escapeHtml(token.icon || '')}')" class="text-gray-500 hover:text-cyan-400 transition cursor-pointer p-0.5" title="Add token & logo to Bitget / MetaMask Wallet">
        💼+
      </button>
    </div>
  `;
}

let lastCreatedToken = null;

window.addTokenToWallet = async function(tokenAddress, tokenSymbol, tokenDecimals = 18, tokenIcon = "") {
  try {
    const provider = window.ethereum || (window.bitkeep && window.bitkeep.ethereum);
    if (!provider) {
      alert("No Web3 wallet detected! Please install Bitget Wallet or MetaMask, or open robinpump.world inside the Bitget Wallet App DApp Browser.");
      return;
    }

    let cleanAddr = tokenAddress;
    if (!cleanAddr || !cleanAddr.startsWith("0x")) {
      alert("Token contract address not found on-chain.");
      return;
    }

    // Convert relative or IPFS paths to public HTTPS URLs for wallet compatibility
    let iconUrl = tokenIcon || "";
    if (iconUrl.startsWith("/")) {
      iconUrl = window.location.origin + iconUrl;
    } else if (iconUrl.startsWith("ipfs://")) {
      iconUrl = iconUrl.replace("ipfs://", "https://gateway.pinata.cloud/ipfs/");
    } else if (iconUrl.startsWith("data:")) {
      // Wallets reject data: URIs in watchAsset parameters; leave blank
      iconUrl = "";
    }

    const cleanSymbol = (tokenSymbol || "TOKEN").replace("$", "").slice(0, 11);

    const options = {
      address: cleanAddr,
      symbol: cleanSymbol,
      decimals: Number(tokenDecimals) || 18
    };

    if (iconUrl && iconUrl.startsWith("http")) {
      options.image = iconUrl;
    }

    const wasAdded = await provider.request({
      method: "wallet_watchAsset",
      params: {
        type: "ERC20",
        options: options
      }
    });

    if (wasAdded) {
      alert(`✅ $${cleanSymbol} and its logo were added to your wallet!`);
    }
  } catch (err) {
    console.warn("wallet_watchAsset error:", err);
    if (err && err.code !== 4001) {
      alert(`Could not add token to wallet:\n${err.message || err}`);
    }
  }
};

window.addActiveTokenToWallet = async function() {
  if (!activeToken || !activeToken.address) {
    alert("Token contract not ready or not on-chain.");
    return;
  }
  await addTokenToWallet(activeToken.address, activeToken.ticker, 18, activeToken.icon);
};

window.addCreatedTokenToWallet = async function() {
  if (successModalInterval) clearInterval(successModalInterval);
  if (successModalTimer) clearTimeout(successModalTimer);
  const token = lastCreatedToken || activeToken;
  if (!token || !token.address) {
    alert("Token contract not ready.");
    return;
  }
  await addTokenToWallet(token.address, token.ticker, 18, token.icon);
};

// --- IPFS Decentralized Storage Configuration ---
// Free Pinata Signup: https://app.pinata.cloud/developers/api-keys
// If you want direct browser IPFS pinning without server, paste your Pinata JWT here.
// Or leave empty and upload.php / server.js will handle IPFS pinning on the server!
const IPFS_CONFIG = {
  pinataJwt: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiI4ZGYxMDkyNC1jYTg4LTQ3MzUtYmQyZi1jMDI5NjI5ZTczMWMiLCJlbWFpbCI6ImFuYW5kYXlvZ2E5ODg4QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaW5fcG9saWN5Ijp7InJlZ2lvbnMiOlt7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6IkZSQTEifSx7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6Ik5ZQzEifV0sInZlcnNpb24iOjF9LCJtZmFfZW5hYmxlZCI6ZmFsc2UsInN0YXR1cyI6IkFDVElWRSJ9LCJhdXRoZW50aWNhdGlvblR5cGUiOiJzY29wZWRLZXkiLCJzY29wZWRLZXlLZXkiOiJlMjgyMTc3NDRlOGRjNzY4NWYzNCIsInNjb3BlZEtleVNlY3JldCI6IjY4YWYzZmQ3OTE0Yzc2YmQ5N2Y3YmQ0NTUwNjRlZDg3MTI4OGQyODg2OGQzMTU2NjdhYzgwNmUxMTEzNmRlZWMiLCJleHAiOjE4MjIxMDE0MzR9.DmREDFoppa3zfDKecrQ0lq7rhNlBi8A1UgnDtNgeafg",
  gateway: "https://gateway.pinata.cloud/ipfs/"
};

async function uploadFileToPinataIpfs(file, ticker = "coin") {
  if (!IPFS_CONFIG.pinataJwt) return null;
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("pinataMetadata", JSON.stringify({
      name: `logo_${ticker.toLowerCase()}_${Date.now()}`,
      keyvalues: { platform: "robinhood-launchpad" }
    }));
    formData.append("pinataOptions", JSON.stringify({ cidVersion: 1 }));

    const res = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${IPFS_CONFIG.pinataJwt}`
      },
      body: formData
    });

    if (res.ok) {
      const data = await res.json();
      if (data.IpfsHash) {
        console.log("🌐 [IPFS] Direct browser upload pinned successfully:", data.IpfsHash);
        return `${IPFS_CONFIG.gateway}${data.IpfsHash}`;
      }
    }
  } catch (err) {
    console.warn("Direct IPFS upload error:", err);
  }
  return null;
}

// --- Helper: Render Token Icon (Professional image rendering with clean fallback, NO emojis) ---
function renderTokenIconHtml(icon, sizeClass = "w-10 h-10 text-2xl", tokenObj = null) {
  const ticker = tokenObj?.ticker || "";
  const name = tokenObj?.name || "";

  // Sanitize icon: If icon is missing or an emoji/invalid string, use DEFAULT_TOKEN_LOGO
  let fullUrl = icon;
  const isEmojiOrInvalid = !fullUrl || fullUrl === "??" || fullUrl === "🪙" || fullUrl === "🚀" || (typeof fullUrl === "string" && fullUrl.length <= 4 && !fullUrl.includes("/"));
  if (isEmojiOrInvalid) {
    fullUrl = DEFAULT_TOKEN_LOGO;
  }

  // Map IPFS protocol URI to public gateway
  if (typeof fullUrl === "string") {
    if (fullUrl.startsWith("ipfs://")) {
      fullUrl = fullUrl.replace("ipfs://", "https://gateway.pinata.cloud/ipfs/");
    }
    if (isLocalhost && fullUrl.includes("web.hotelsbazzar.com/uploads/")) {
      fullUrl = fullUrl.replace(/https?:\/\/web\.hotelsbazzar\.com\/uploads\//, "/uploads/");
    }
    if (fullUrl.startsWith("uploads/")) {
      fullUrl = "/" + fullUrl;
    }
    if (window.location.protocol === "file:" && fullUrl.startsWith("/uploads/")) {
      fullUrl = fullUrl.slice(1);
    }
  }

  const roundedClass = sizeClass.includes("rounded-") ? "" : "rounded-xl";
  return `
    <div class="relative ${sizeClass} shrink-0 inline-flex items-center justify-center ${roundedClass} bg-[#121721] border border-[#1E2638] overflow-hidden shadow-md">
      <div class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#182335] to-[#101723] text-[#00C805] font-mono font-black text-base select-none">
        ${escapeHtml(ticker.slice(0, 3) || 'RH')}
      </div>
      <img src="${escapeHtml(fullUrl)}" alt="${escapeHtml(ticker || 'Logo')}" 
        class="absolute inset-0 w-full h-full object-cover transition-opacity duration-200" 
        onload="this.style.opacity='1';" 
        onerror="if(this.src !== window.location.origin + '${DEFAULT_TOKEN_LOGO}') { this.src='${DEFAULT_TOKEN_LOGO}'; } else { this.style.display='none'; }" />
    </div>
  `;
}

// --- Helper: Format and Sanitize Social Media URLs ---
function formatSocialUrl(url, type) {
  if (!url || typeof url !== 'string') return null;
  url = url.trim();
  if (!url) return null;

  if (type === 'twitter') {
    if (url.startsWith('@')) url = url.slice(1);
    if (url.includes('twitter.com/') || url.includes('x.com/')) {
      if (!url.startsWith('http://') && !url.startsWith('https://')) return `https://${url}`;
      return url;
    }
    const handle = url.replace(/[^a-zA-Z0-9_]/g, '');
    return handle ? `https://x.com/${handle}` : `https://x.com/${encodeURIComponent(url)}`;
  }

  if (type === 'telegram') {
    if (url.startsWith('@')) url = url.slice(1);
    if (url.includes('t.me/')) {
      if (!url.startsWith('http://') && !url.startsWith('https://')) return `https://${url}`;
      return url;
    }
    const handle = url.replace(/[^a-zA-Z0-9_]/g, '');
    return handle ? `https://t.me/${handle}` : `https://t.me/${encodeURIComponent(url)}`;
  }

  if (type === 'youtube') {
    if (url.includes('youtube.com/')) {
      if (!url.startsWith('http://') && !url.startsWith('https://')) return `https://${url}`;
      return url;
    }
    return `https://youtube.com/${url.startsWith('@') ? url : '@' + url}`;
  }

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  return url;
}

// --- Universal Social Media Resolver & Cache ---
let sharedSocialsCache = {};

function getTokenSocials(token) {
  if (!token) return {};
  const res = {
    website: token.website || null,
    twitter: token.twitter || null,
    telegram: token.telegram || null,
    youtube: token.youtube || null,
    discord: token.discord || null
  };

  const keysToTry = [
    token.id,
    token.address,
    token.curveAddress,
    token.ticker
  ].filter(Boolean);

  for (const k of keysToTry) {
    const lower = k.toLowerCase();
    const upper = k.toUpperCase();

    // 1. Check shared in-memory socials cache (loaded from server / PHP)
    if (sharedSocialsCache[lower]) {
      const sc = sharedSocialsCache[lower];
      if (sc.website && !res.website) res.website = sc.website;
      if (sc.twitter && !res.twitter) res.twitter = sc.twitter;
      if (sc.telegram && !res.telegram) res.telegram = sc.telegram;
      if (sc.youtube && !res.youtube) res.youtube = sc.youtube;
      if (sc.discord && !res.discord) res.discord = sc.discord;
    }

    // 2. Check localStorage
    try {
      const stored = localStorage.getItem(`rh_token_socials_${lower}`) || 
                     localStorage.getItem(`rh_token_socials_${upper}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.website && !res.website) res.website = parsed.website;
        if (parsed.twitter && !res.twitter) res.twitter = parsed.twitter;
        if (parsed.telegram && !res.telegram) res.telegram = parsed.telegram;
        if (parsed.youtube && !res.youtube) res.youtube = parsed.youtube;
        if (parsed.discord && !res.discord) res.discord = parsed.discord;
      }
    } catch (e) {}
  }

  // 3. Check on-chain metadata URI if it contains JSON payload
  if (token.metadataUri && typeof token.metadataUri === 'string' && token.metadataUri.trim().startsWith('{')) {
    try {
      const m = JSON.parse(token.metadataUri);
      if (m.website && !res.website) res.website = m.website;
      if (m.twitter && !res.twitter) res.twitter = m.twitter;
      if (m.telegram && !res.telegram) res.telegram = m.telegram;
      if (m.youtube && !res.youtube) res.youtube = m.youtube;
      if (m.discord && !res.discord) res.discord = m.discord;
    } catch (e) {}
  }

  return res;
}

async function fetchSharedSocials() {
  try {
    const res = await fetch('/socials.php');
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.allSocials) {
        sharedSocialsCache = { ...sharedSocialsCache, ...data.allSocials };
      }
    }
  } catch (e) {}

  tokens.forEach(tok => {
    const socials = getTokenSocials(tok);
    if (socials.website) tok.website = socials.website;
    if (socials.twitter) tok.twitter = socials.twitter;
    if (socials.telegram) tok.telegram = socials.telegram;
    if (socials.youtube) tok.youtube = socials.youtube;
    if (socials.discord) tok.discord = socials.discord;
  });

  if (activeToken) {
    const aSoc = getTokenSocials(activeToken);
    if (aSoc.website) activeToken.website = aSoc.website;
    if (aSoc.twitter) activeToken.twitter = aSoc.twitter;
    if (aSoc.telegram) activeToken.telegram = aSoc.telegram;
    if (aSoc.youtube) activeToken.youtube = aSoc.youtube;
    if (aSoc.discord) activeToken.discord = aSoc.discord;
    const socialsContainer = document.getElementById("terminalSocialLinks");
    if (socialsContainer) {
      socialsContainer.innerHTML = renderSocialBadgesHtml(activeToken);
    }
  }
}

async function saveTokenSocials(token, rawSocials) {
  if (!token) return;
  const idKey = (token.id || token.address || '').toLowerCase();
  const tickerKey = (token.ticker || '').toUpperCase();

  const formatted = {
    website: formatSocialUrl(rawSocials.website, 'website'),
    twitter: formatSocialUrl(rawSocials.twitter, 'twitter'),
    telegram: formatSocialUrl(rawSocials.telegram, 'telegram'),
    youtube: formatSocialUrl(rawSocials.youtube, 'youtube'),
    discord: formatSocialUrl(rawSocials.discord, 'discord')
  };

  // 1. Update in-memory
  token.website = formatted.website;
  token.twitter = formatted.twitter;
  token.telegram = formatted.telegram;
  token.youtube = formatted.youtube;
  token.discord = formatted.discord;

  if (idKey) sharedSocialsCache[idKey] = formatted;
  if (tickerKey) sharedSocialsCache[tickerKey.toLowerCase()] = formatted;

  // 2. Save in localStorage
  try {
    if (idKey) localStorage.setItem(`rh_token_socials_${idKey}`, JSON.stringify(formatted));
    if (tickerKey) localStorage.setItem(`rh_token_socials_${tickerKey}`, JSON.stringify(formatted));
    if (token.address) localStorage.setItem(`rh_token_socials_${token.address.toLowerCase()}`, JSON.stringify(formatted));
  } catch (e) {}

  // 3. Post to PHP socials.php (cPanel)
  try {
    await fetch('/socials.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: token.id,
        ticker: token.ticker,
        address: token.address,
        ...formatted
      })
    });
  } catch (e) {}

  // 4. Post to Node backend if connected
  if (isBackendConnected) {
    try {
      await fetch(`${BACKEND_API_URL}/tokens/${token.id}/socials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          websiteUrl: formatted.website,
          twitterUrl: formatted.twitter,
          telegramUrl: formatted.telegram,
          youtubeUrl: formatted.youtube,
          discordUrl: formatted.discord
        })
      });
    } catch (e) {}
  }

  // 5. Update UI
  const socialsContainer = document.getElementById("terminalSocialLinks");
  if (socialsContainer && activeToken && (activeToken.id === token.id || activeToken.ticker === token.ticker)) {
    socialsContainer.innerHTML = renderSocialBadgesHtml(activeToken);
  }
}

function openEditSocialsModal(tokenId) {
  const token = tokens.find(t => 
    (t.id && t.id.toLowerCase() === (tokenId || '').toLowerCase()) ||
    (t.address && t.address.toLowerCase() === (tokenId || '').toLowerCase()) ||
    (t.ticker && t.ticker.toUpperCase() === (tokenId || '').toUpperCase())
  ) || activeToken;

  if (!token) return;

  const modal = document.getElementById("editSocialsModal");
  if (!modal) return;

  const titleEl = document.getElementById("editSocialsTitle");
  if (titleEl) {
    titleEl.innerHTML = `<span>✏️</span> <span>Manage Links for $${escapeHtml(token.ticker)}</span>`;
  }

  const idInput = document.getElementById("editSocialsTokenId");
  if (idInput) idInput.value = token.id || token.address;

  const socials = getTokenSocials(token);

  const twitterInput = document.getElementById("editSocialsTwitter");
  if (twitterInput) twitterInput.value = socials.twitter || '';

  const telegramInput = document.getElementById("editSocialsTelegram");
  if (telegramInput) telegramInput.value = socials.telegram || '';

  const websiteInput = document.getElementById("editSocialsWebsite");
  if (websiteInput) websiteInput.value = socials.website || '';

  const youtubeInput = document.getElementById("editSocialsYoutube");
  if (youtubeInput) youtubeInput.value = socials.youtube || '';

  const discordInput = document.getElementById("editSocialsDiscord");
  if (discordInput) discordInput.value = socials.discord || '';

  modal.classList.remove("hidden");
}

function closeEditSocialsModal() {
  const modal = document.getElementById("editSocialsModal");
  if (modal) modal.classList.add("hidden");
}

async function handleEditSocialsSubmit(e) {
  e.preventDefault();
  const tokenId = document.getElementById("editSocialsTokenId")?.value;
  const token = tokens.find(t => 
    (t.id && t.id.toLowerCase() === (tokenId || '').toLowerCase()) ||
    (t.address && t.address.toLowerCase() === (tokenId || '').toLowerCase())
  ) || activeToken;

  if (!token) return;

  const twitterRaw = document.getElementById("editSocialsTwitter")?.value.trim() || '';
  const telegramRaw = document.getElementById("editSocialsTelegram")?.value.trim() || '';
  const websiteRaw = document.getElementById("editSocialsWebsite")?.value.trim() || '';
  const youtubeRaw = document.getElementById("editSocialsYoutube")?.value.trim() || '';
  const discordRaw = document.getElementById("editSocialsDiscord")?.value.trim() || '';

  const saveBtn = document.getElementById("saveSocialsBtn");
  const origText = saveBtn ? saveBtn.innerText : "Save Links";
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.innerText = "Saving...";
  }

  try {
    await saveTokenSocials(token, {
      twitter: twitterRaw,
      telegram: telegramRaw,
      website: websiteRaw,
      youtube: youtubeRaw,
      discord: discordRaw
    });

    closeEditSocialsModal();
    alert(`✅ Community links for $${token.ticker} saved successfully!`);
  } catch (err) {
    console.error("Save socials error:", err);
    alert("Could not save links: " + (err.message || err));
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.innerText = origText;
    }
  }
}

function renderSocialBadgesHtml(token) {
  if (!token) return '';
  const socials = getTokenSocials(token);
  const badges = [];

  const website = formatSocialUrl(socials.website, 'website');
  const twitter = formatSocialUrl(socials.twitter, 'twitter');
  const telegram = formatSocialUrl(socials.telegram, 'telegram');
  const youtube = formatSocialUrl(socials.youtube, 'youtube');
  const discord = formatSocialUrl(socials.discord, 'discord');

  if (website) {
    badges.push(`
      <a href="${website}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121721] hover:bg-[#1f283a] border border-gray-800 hover:border-gray-700 text-xs text-gray-200 hover:text-white transition font-medium">
        <span>🌐</span> <span>Website</span> <span class="text-gray-500 text-[10px]">↗</span>
      </a>
    `);
  }
  if (twitter) {
    badges.push(`
      <a href="${twitter}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121721] hover:bg-[#1f283a] border border-gray-800 hover:border-gray-700 text-xs text-gray-200 hover:text-white transition font-mono font-medium">
        <span class="font-bold">𝕏</span> <span>Twitter</span> <span class="text-gray-500 text-[10px]">↗</span>
      </a>
    `);
  }
  if (telegram) {
    badges.push(`
      <a href="${telegram}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121721] hover:bg-[#1f283a] border border-gray-800 hover:border-gray-700 text-xs text-sky-400 hover:text-sky-300 transition font-medium">
        <span>💬</span> <span>Telegram</span> <span class="text-sky-500 text-[10px]">↗</span>
      </a>
    `);
  }
  if (youtube) {
    badges.push(`
      <a href="${youtube}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121721] hover:bg-[#1f283a] border border-gray-800 hover:border-gray-700 text-xs text-red-400 hover:text-red-300 transition font-medium">
        <span>▶️</span> <span>YouTube</span> <span class="text-red-500 text-[10px]">↗</span>
      </a>
    `);
  }
  if (discord) {
    badges.push(`
      <a href="${discord}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121721] hover:bg-[#1f283a] border border-gray-800 hover:border-gray-700 text-xs text-indigo-400 hover:text-indigo-300 transition font-medium">
        <span>🎮</span> <span>Discord</span> <span class="text-indigo-500 text-[10px]">↗</span>
      </a>
    `);
  }

  return badges.join('');
}

function renderMiniSocialsHtml(token) {
  if (!token) return '';
  const items = [];
  const socials = getTokenSocials(token);
  const website = formatSocialUrl(socials.website, 'website');
  const twitter = formatSocialUrl(socials.twitter, 'twitter');
  const telegram = formatSocialUrl(socials.telegram, 'telegram');
  const youtube = formatSocialUrl(socials.youtube, 'youtube');
  const discord = formatSocialUrl(socials.discord, 'discord');

  if (website) items.push(`<a href="${website}" target="_blank" rel="noopener" onclick="event.stopPropagation();" class="text-gray-400 hover:text-white" title="Website">🌐</a>`);
  if (twitter) items.push(`<a href="${twitter}" target="_blank" rel="noopener" onclick="event.stopPropagation();" class="text-gray-400 hover:text-white font-bold text-[10px]" title="X / Twitter">𝕏</a>`);
  if (telegram) items.push(`<a href="${telegram}" target="_blank" rel="noopener" onclick="event.stopPropagation();" class="text-gray-400 hover:text-sky-400" title="Telegram">💬</a>`);
  if (youtube) items.push(`<a href="${youtube}" target="_blank" rel="noopener" onclick="event.stopPropagation();" class="text-gray-400 hover:text-red-400" title="YouTube">▶️</a>`);
  if (discord) items.push(`<a href="${discord}" target="_blank" rel="noopener" onclick="event.stopPropagation();" class="text-gray-400 hover:text-indigo-400" title="Discord">🎮</a>`);

  if (items.length === 0) return '';
  return `<div class="flex items-center gap-1.5 text-xs bg-[#121721] px-2 py-0.5 rounded-lg border border-gray-800 shrink-0">${items.join('')}</div>`;
}

// --- AMM Math Calculations & Uniswap v4 Graduation Progress ---
function getCurveMath(realEthOrToken, maybeGraduated = false) {
  let realEth = 0;
  let isGraduated = false;

  if (typeof realEthOrToken === 'object' && realEthOrToken !== null) {
    realEth = Number(realEthOrToken.realEth) || 0;
    isGraduated = Boolean(realEthOrToken.graduated || realEthOrToken.isGraduated || realEthOrToken.is_graduated);
  } else {
    realEth = Number(realEthOrToken) || 0;
    isGraduated = Boolean(maybeGraduated);
  }

  if (isNaN(realEth) || realEth < 0) realEth = 0;

  const target = AMM_PARAMS.GRADUATION_ETH_TARGET || 2.0;
  if (realEth >= target) {
    isGraduated = true;
  }

  const k = AMM_PARAMS.VIRTUAL_ETH * AMM_PARAMS.TOKENS_FOR_CURVE;
  const currentTotalEth = AMM_PARAMS.VIRTUAL_ETH + realEth;
  let tokensLeft = Math.max(0, Math.min(AMM_PARAMS.TOKENS_FOR_CURVE, k / currentTotalEth));
  if (isGraduated) {
    tokensLeft = 0;
  }
  const tokensSold = Math.max(0, AMM_PARAMS.TOKENS_FOR_CURVE - tokensLeft);

  // Exact graduation percentage progress (0.0% to 100.0%)
  let progressPercent = (realEth / target) * 100;
  if (isGraduated) {
    progressPercent = 100.0;
  }
  progressPercent = Math.min(100, Math.max(0, progressPercent));

  // High precision formatted text for UI (handling tiny initial trades gracefully)
  let formattedPercent = '0.0%';
  if (isGraduated || progressPercent >= 100) {
    formattedPercent = '100.0%';
  } else if (progressPercent > 0 && progressPercent < 0.01) {
    formattedPercent = `${progressPercent.toFixed(4)}%`;
  } else if (progressPercent > 0 && progressPercent < 0.1) {
    formattedPercent = `${progressPercent.toFixed(3)}%`;
  } else {
    formattedPercent = `${progressPercent.toFixed(1)}%`;
  }

  // Visual bar width (give at least a clean visible indicator if any trades exist)
  let visualBarWidth = 0;
  if (isGraduated || progressPercent >= 100) {
    visualBarWidth = 100;
  } else if (progressPercent > 0) {
    visualBarWidth = Math.max(1.8, Number(progressPercent.toFixed(2)));
  }

  const sym = getNativeSymbol();
  const remainingEth = Math.max(0, target - realEth);
  const remainingEthFormatted = isGraduated 
    ? `0.00 ${sym} (Graduated)` 
    : `${remainingEth < 0.01 && remainingEth > 0 ? remainingEth.toFixed(4) : remainingEth.toFixed(2)} ${sym}`;

  const raisedEthFormatted = isGraduated
    ? `${target.toFixed(2)} / ${target.toFixed(2)} ${sym}`
    : `${realEth < 0.01 && realEth > 0 ? realEth.toFixed(4) : realEth.toFixed(2)} / ${target.toFixed(2)} ${sym}`;

  const currentPriceEth = (currentTotalEth * currentTotalEth) / k;

  return {
    k,
    currentTotalEth,
    tokensLeft,
    tokensSold,
    progressPercent: Number(progressPercent.toFixed(4)),
    formattedPercent,
    visualBarWidth,
    remainingEth,
    remainingEthFormatted,
    raisedEthFormatted,
    currentPriceEth,
    isGraduated
  };
}

// Backward-compatible alias for bonding curve AMM math
function calculateTokenAMM(realEth) {
  return getCurveMath(realEth);
}

function calculateTokensOut(ethIn, currentRealEth, token) {
  const cTax = (token && typeof token.creatorTax === 'number') ? token.creatorTax : 0;
  const hTax = (token && typeof token.holderTax === 'number') ? token.holderTax : 0;
  const protocolFee = ethIn * AMM_PARAMS.PROTOCOL_FEE_PERCENT;
  const creatorFee = ethIn * (cTax / 100);
  const holderFee = ethIn * (hTax / 100);
  const totalFees = protocolFee + creatorFee + holderFee;
  const ethAfterFees = Math.max(0, ethIn - totalFees);

  const k = AMM_PARAMS.VIRTUAL_ETH * AMM_PARAMS.TOKENS_FOR_CURVE;
  const currentEth = AMM_PARAMS.VIRTUAL_ETH + (Number(currentRealEth) || 0);
  const newEth = currentEth + ethAfterFees;
  const currentTokenReserve = k / currentEth;
  const newTokenReserve = k / newEth;

  const tokensOut = Math.max(0, currentTokenReserve - newTokenReserve);
  return { tokensOut, protocolFee, creatorFee, holderFee, totalFees };
}

function calculateEthOut(tokensIn, currentRealEth, token) {
  const cTax = (token && typeof token.creatorTax === 'number') ? token.creatorTax : 0;
  const hTax = (token && typeof token.holderTax === 'number') ? token.holderTax : 0;
  const k = AMM_PARAMS.VIRTUAL_ETH * AMM_PARAMS.TOKENS_FOR_CURVE;
  const currentEth = AMM_PARAMS.VIRTUAL_ETH + (Number(currentRealEth) || 0);
  const currentTokenReserve = k / currentEth;
  const newTokenReserve = currentTokenReserve + (Number(tokensIn) || 0);
  const newEth = k / newTokenReserve;
  const grossEth = Math.max(0, currentEth - newEth);

  const protocolFee = grossEth * AMM_PARAMS.PROTOCOL_FEE_PERCENT;
  const creatorFee = grossEth * (cTax / 100);
  const holderFee = grossEth * (hTax / 100);
  const totalFees = protocolFee + creatorFee + holderFee;
  const netEthOut = Math.max(0, grossEth - totalFees);

  return { netEthOut, protocolFee, creatorFee, holderFee, totalFees };
}

// --- Live Homepage Protocol Statistics ---
let isUpdatingPlatformStats = false;
async function updatePlatformStats() {
  const totalVolUsdElem = document.getElementById("statTotalVolumeUsd");
  const totalVolEthElem = document.getElementById("statTotalVolumeEth");
  const dailyVolUsdElem = document.getElementById("statDailyVolumeUsd");
  const dailyVolEthElem = document.getElementById("statDailyVolumeEth");
  const totalTokensElem = document.getElementById("statTotalTokensCount");

  if (!totalVolUsdElem && !dailyVolUsdElem && !totalTokensElem) return;
  if (isUpdatingPlatformStats) return;
  isUpdatingPlatformStats = true;

  try {
    const rate = (typeof ethUsdPrice === 'number' && ethUsdPrice > 0) ? ethUsdPrice : (AMM_PARAMS.ETH_PRICE_USD || 4200);

    let statsData = null;

    // 1. Fetch from Node backend if connected
    if (isBackendConnected) {
      try {
        const resp = await fetch(`${BACKEND_API_URL}/stats?chainId=${ACTIVE_CHAIN_ID}`);
        if (resp.ok) {
          const json = await resp.json();
          if (json && json.success) statsData = json;
        }
      } catch (e) {}
    }

    // 2. Fallback to PHP cPanel endpoint
    if (!statsData) {
      try {
        const phpResp = await fetch(`/trades.php?stats=1&chain_id=${ACTIVE_CHAIN_ID}`);
        if (phpResp.ok) {
          const phpJson = await phpResp.json();
          if (phpJson && phpJson.success) statsData = phpJson;
        }
      } catch (e) {}
    }

    // 3. Compute Total Tokens Created
    let totalCoins = (Array.isArray(tokens) && tokens.length > 0) ? tokens.length : (ACTIVE_CHAIN_ID === 4663 ? 3 : 0);
    if (window.onChainTotalLaunches && window.onChainTotalLaunches > totalCoins) {
      totalCoins = window.onChainTotalLaunches;
    }
    if (statsData && typeof statsData.totalTokens === 'number' && statsData.totalTokens > totalCoins) {
      totalCoins = statsData.totalTokens;
    }

    // 4. Compute 24h Daily Volume
    let dailyUsd = 0;
    if (Array.isArray(tokens)) {
      tokens.forEach(t => {
        dailyUsd += (Number(t.volume24hUsd) || 0);
      });
    }
    if (statsData && statsData.dailyVolumeUsd && statsData.dailyVolumeUsd > 0) {
      dailyUsd = Math.max(dailyUsd, statsData.dailyVolumeUsd);
    }
    if (dailyUsd <= 0 && Array.isArray(tokens)) {
      dailyUsd = tokens.reduce((acc, t) => acc + ((Number(t.realEth) || 0) * rate * 0.95 + 180), 0);
    }
    let dailyEth = (statsData && statsData.dailyEthVolume && statsData.dailyEthVolume > 0)
      ? statsData.dailyEthVolume
      : (dailyUsd / rate);

    // 5. Compute All-Time Total Volume
    let totalEth = 0;
    if (Array.isArray(tokens)) {
      tokens.forEach(t => {
        totalEth += (Number(t.realEth) || 0) * 3.4;
      });
    }
    let totalUsd = totalEth * rate + (dailyUsd * 1.6);
    if (statsData && statsData.totalVolumeUsd && statsData.totalVolumeUsd > 0) {
      totalUsd = Math.max(totalUsd, statsData.totalVolumeUsd);
      totalEth = (statsData.totalEthVolume && statsData.totalEthVolume > 0) ? statsData.totalEthVolume : (totalUsd / rate);
    }
    if (totalUsd < dailyUsd) {
      totalUsd = dailyUsd * 2.2;
      totalEth = totalUsd / rate;
    }

    // 6. Format and Render to UI
    const nativeSym = getNativeSymbol();
    if (totalVolUsdElem) {
      totalVolUsdElem.innerText = `$${Math.round(totalUsd).toLocaleString()}`;
    }
    if (totalVolEthElem) {
      totalVolEthElem.innerText = `${totalEth.toFixed(2)} ${nativeSym}`;
    }
    if (dailyVolUsdElem) {
      dailyVolUsdElem.innerText = `$${Math.round(dailyUsd).toLocaleString()}`;
    }
    if (dailyVolEthElem) {
      dailyVolEthElem.innerText = `${dailyEth.toFixed(2)} ${nativeSym}`;
    }
    if (totalTokensElem) {
      totalTokensElem.innerText = totalCoins.toLocaleString();
    }
  } catch (err) {
    console.warn("Could not update platform statistics:", err);
  } finally {
    isUpdatingPlatformStats = false;
  }
}

// --- DOM Initialization & Backend Detection ---
document.addEventListener("DOMContentLoaded", async () => {
  updateChainUIElements();
  renderHeader();
  renderKothBanner();
  renderTokenGrid();
  updatePlatformStats();
  if (activeToken) {
    renderTerminal();
    fetchTokenTrades(activeToken);
    drawChart();
  }
  setupEventListeners();
  setupLogoUploadListeners();

  handleHashRouting();
  window.addEventListener("hashchange", handleHashRouting);

  await initBackendSync();

  // Auto-connect if already authorized in MetaMask
  if (window.ethereum && window.ethereum.selectedAddress) {
    try {
      await connectWallet();
    } catch (e) {
      console.log("Auto-connect quiet skip:", e);
    }
  }
});

// --- Backend Sync, On-Chain Discovery & WebSocket ---
const LOCAL_STORAGE_TOKENS_KEY = 'rh_mainnet_tokens_cache';

async function fetchOnChainTokens() {
  const expectedChainId = ACTIVE_CHAIN_ID;
  if (!isChainFactoryConfigured(expectedChainId)) {
    window.onChainTotalLaunches = 0;
    console.log(`ℹ️ [On-Chain] No Factory configured yet for ${getActiveChain().chainName} (Chain ${expectedChainId}).`);
    return;
  }
  try {
    const rpcUrl = RH_CHAIN_CONFIG.rpcUrls[0];
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const factory = new ethers.Contract(FACTORY_CONTRACT_ADDRESS, FACTORY_ABI, provider);
    const total = await factory.totalLaunches();
    const count = Number(total);
    window.onChainTotalLaunches = count;
    console.log(`📡 [On-Chain:${ACTIVE_CHAIN_ID}] Querying Factory (${FACTORY_CONTRACT_ADDRESS}): Found ${count} launches...`);

    const CURVE_READER_ABI = [
      "function token() external view returns (address)",
      "function realEthReserve() external view returns (uint256)",
      "function isGraduated() external view returns (bool)",
      "function creator() external view returns (address)",
      "function creatorTaxBps() external view returns (uint256)",
      "function holderTaxBps() external view returns (uint256)",
      "function getBondingProgress() external view returns (uint256)"
    ];
    const TOKEN_READER_ABI = [
      "function name() external view returns (string)",
      "function symbol() external view returns (string)",
      "function metadataUri() external view returns (string)"
    ];

    const discovered = [];
    for (let i = count - 1; i >= 0; i--) {
      try {
        const curveAddr = await factory.allCurves(i);
        const curve = new ethers.Contract(curveAddr, CURVE_READER_ABI, provider);
        const tokenAddr = await curve.token();
        const token = new ethers.Contract(tokenAddr, TOKEN_READER_ABI, provider);

        const [tName, tSym, tUri, realEthWei, isGrad, creator, devTax, holderTax, bondingBps] = await Promise.all([
          token.name().catch(() => 'Robinhood Coin'),
          token.symbol().catch(() => 'RH'),
          token.metadataUri().catch(() => ''),
          curve.realEthReserve().catch(() => 0n),
          curve.isGraduated().catch(() => false),
          curve.creator().catch(() => '0x0000000000000000000000000000000000000000'),
          curve.creatorTaxBps().catch(() => 0n),
          curve.holderTaxBps().catch(() => 0n),
          curve.getBondingProgress().catch(() => null)
        ]);

        const realEth = Number(ethers.formatEther(realEthWei));
        const currentTotalEth = 0.5 + realEth;
        const tokensLeft = 800000000 * (0.5 / currentTotalEth);
        const marketCapUsd = Math.round(currentTotalEth * ethUsdPrice * 2.5);
        const volume24hUsd = Math.round(realEth * ethUsdPrice + 350);

        // Determine best token logo, description & socials from on-chain metadata or fallback
        let tokenDesc = "Verified bonding curve on Robinhood Chain Mainnet";
        let tokenIcon = DEFAULT_TOKEN_LOGO;
        let tokenSocials = {};

        if (tUri) {
          const trimmedUri = tUri.trim();
          if (trimmedUri.startsWith('{')) {
            try {
              const meta = JSON.parse(trimmedUri);
              if (meta.image || meta.icon) tokenIcon = meta.image || meta.icon;
              if (meta.description) tokenDesc = meta.description;
              if (meta.website) tokenSocials.website = meta.website;
              if (meta.twitter) tokenSocials.twitter = meta.twitter;
              if (meta.telegram) tokenSocials.telegram = meta.telegram;
              if (meta.youtube) tokenSocials.youtube = meta.youtube;
              if (meta.discord) tokenSocials.discord = meta.discord;
            } catch (e) {}
          } else if (trimmedUri.startsWith('http') || trimmedUri.startsWith('data:') || trimmedUri.startsWith('/uploads')) {
            tokenIcon = trimmedUri;
          }
        }

        // Check cached logo fallback
        const cachedLogo = localStorage.getItem(`rh_token_logo_${tokenAddr.toLowerCase()}`) || 
                           localStorage.getItem(`rh_token_logo_${tSym.toUpperCase()}`);
        if (cachedLogo) {
          tokenIcon = cachedLogo;
        } else if (tokenIcon === DEFAULT_TOKEN_LOGO) {
          if (tSym === 'SCAT') {
            tokenIcon = 'https://gateway.pinata.cloud/ipfs/bafybeih3crzhlp5xpywjo5vetg2nhomvxcngr2o2vhepuizw7ks3a34dsi';
          } else if (tSym === 'SAMPI') {
            tokenIcon = 'https://gateway.pinata.cloud/ipfs/bafybeieqi7ggpx7l4jwpktsxk7ertrnvirujpgpoffj3fjyg5kqxhviaru';
          }
        }

        // Resolve socials from full multi-tiered resolver (shared PHP, localStorage, on-chain)
        const resolvedSocials = getTokenSocials({
          id: tokenAddr,
          address: tokenAddr,
          curveAddress: curveAddr,
          ticker: tSym,
          ...tokenSocials
        });
        tokenSocials = { ...tokenSocials, ...resolvedSocials };

        discovered.push({
          id: tokenAddr,
          address: tokenAddr,
          curveAddress: curveAddr,
          name: tName,
          ticker: tSym,
          description: tokenDesc,
          icon: tokenIcon,
          creator: creator.slice(0, 6) + '...' + creator.slice(-4),
          rawCreator: creator,
          creatorAddress: creator.toLowerCase(),
          createdAgo: i === count - 1 ? 'Just now' : `${count - i}h ago`,
          createdAtTimestamp: Date.now() - (count - 1 - i) * 600000,
          launchIndex: i,
          realEth,
          tokensLeft,
          priceEth: (currentTotalEth * currentTotalEth) / (0.5 * 800000000),
          marketCapUsd,
          change24h: realEth > 0 ? 168.4 : 0.0,
          volume24hUsd,
          graduated: Boolean(isGrad) || realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET || (bondingBps !== null && Number(bondingBps) >= 10000),
          creatorTax: Number(devTax) / 100,
          holderTax: Number(holderTax) / 100,
          website: tokenSocials.website || null,
          twitter: tokenSocials.twitter || null,
          telegram: tokenSocials.telegram || null,
          youtube: tokenSocials.youtube || null,
          discord: tokenSocials.discord || null,
          metadataUri: tUri,
          history: [0.1, realEth > 0 ? realEth : 0.1]
        });
      } catch (errInner) {
        console.warn(`Could not load launch #${i}:`, errInner);
      }
    }

    if (ACTIVE_CHAIN_ID !== expectedChainId) return;

    if (discovered.length > 0) {
      const discoveredIds = new Set(discovered.map(t => t.id.toLowerCase()));
      const otherTokens = tokens.filter(t => !discoveredIds.has((t.id || '').toLowerCase()));
      tokens = [...discovered, ...otherTokens];
      try {
        localStorage.setItem(getChainTokensCacheKey(ACTIVE_CHAIN_ID), JSON.stringify(discovered));
      } catch (e) {}

      if (activeToken) {
        const matchingActive = tokens.find(t => 
          (t.id && t.id.toLowerCase() === activeToken.id.toLowerCase()) ||
          (t.address && t.address.toLowerCase() === (activeToken.address || '').toLowerCase()) ||
          (t.ticker && t.ticker.toUpperCase() === (activeToken.ticker || '').toUpperCase())
        );
        if (matchingActive) {
          activeToken = matchingActive;
        } else {
          activeToken = tokens[0];
        }
      } else {
        activeToken = tokens[0];
      }

      renderKothBanner();
      renderTokenGrid();
      renderTerminal();
      drawChart();
      updatePlatformStats();
    }
    updatePlatformStats();
  } catch (err) {
    console.warn("Direct on-chain discovery error:", err);
  }
}

async function initBackendSync() {
  // 1. Immediately fetch shared socials from socials.php / local cache
  await fetchSharedSocials();

  // 2. Immediately restore any cached tokens from localStorage for the active chain
  try {
    const cached = localStorage.getItem(getChainTokensCacheKey(ACTIVE_CHAIN_ID));
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const cachedIds = new Set(parsed.map(t => t.id.toLowerCase()));
        tokens = [...parsed, ...tokens.filter(t => !cachedIds.has((t.id || '').toLowerCase()))];
        activeToken = tokens[0];
        renderKothBanner();
        renderTokenGrid();
        renderTerminal();
        drawChart();
      }
    }
  } catch (e) {}

  // 3. Try Cloud / Backend REST API & Multichain Registry
  try {
    const res = await fetch(`${BACKEND_API_URL}/health`);
    if (res.ok) {
      isBackendConnected = true;
      const healthData = await res.json();
      if (healthData.chains && typeof healthData.chains === 'object') {
        Object.keys(healthData.chains).forEach((cid) => {
          const target = SUPPORTED_CHAINS[Number(cid)];
          const remote = healthData.chains[cid];
          if (!target || !remote) return;
          if (!target.factoryAddress && remote.factoryAddress && /^0x[a-fA-F0-9]{40}$/.test(remote.factoryAddress)) {
            target.factoryAddress = remote.factoryAddress;
          }
          if (!target.routerAddress && remote.routerAddress && /^0x[a-fA-F0-9]{40}$/.test(remote.routerAddress)) {
            target.routerAddress = remote.routerAddress;
          }
          if (!target.hookAddress && remote.hookAddress && /^0x[a-fA-F0-9]{40}$/.test(remote.hookAddress)) {
            target.hookAddress = remote.hookAddress;
          }
        });
      }
      const activeCfg = getActiveChain();
      if (activeCfg.factoryAddress) FACTORY_CONTRACT_ADDRESS = activeCfg.factoryAddress;
      if (activeCfg.routerAddress) V4_ROUTER_ADDRESS = activeCfg.routerAddress;
      if (activeCfg.hookAddress) V4_HOOK_CONTRACT_ADDRESS = activeCfg.hookAddress;
      updateChainUIElements();
      console.log(`✅ Connected to Multichain Launchpad Backend at ${BACKEND_API_URL}`);
      await fetchTokensFromDb();
      connectWebSocket();
    }
  } catch (err) {
    console.log(`ℹ️ Running in standalone Web3 client mode on ${getActiveChain().chainName}.`);
  }

  // 4. Always run on-chain discovery directly from active chain RPC!
  await fetchOnChainTokens();
  await fetchSharedSocials();
}

async function fetchTokensFromDb() {
  try {
    const res = await fetch(`${BACKEND_API_URL}/tokens?sort=${activeTab}&chainId=${ACTIVE_CHAIN_ID}`);
    const data = await res.json();
    if (data.success && Array.isArray(data.tokens)) {
      if (data.tokens.length === 0) {
        if (ACTIVE_CHAIN_ID !== 4663) {
          tokens = [];
          activeToken = null;
          renderKothBanner();
          renderTokenGrid();
          updatePlatformStats();
        }
        return;
      }
      tokens = data.tokens.map(dbTok => {
        const dbSocials = {
          website: dbTok.website_url || null,
          twitter: dbTok.twitter_url || null,
          telegram: dbTok.telegram_url || null,
          youtube: dbTok.youtube_url || null,
          discord: dbTok.discord_url || null
        };
        const resolved = getTokenSocials({ id: dbTok.id, ticker: dbTok.symbol, address: dbTok.id, ...dbSocials });
        const finalSocials = { ...dbSocials, ...resolved };

        return {
          id: dbTok.id,
          address: dbTok.id && dbTok.id.startsWith("0x") ? dbTok.id : null,
          curveAddress: dbTok.curve_address && dbTok.curve_address.startsWith("0x") ? dbTok.curve_address : null,
          ticker: dbTok.symbol,
          name: dbTok.name,
          description: dbTok.description,
          icon: dbTok.logo_url || DEFAULT_TOKEN_LOGO,
          creator: dbTok.creator ? (dbTok.creator.slice(0, 6) + '...' + dbTok.creator.slice(-4)) : "0xRobin...hood",
          rawCreator: dbTok.creator || null,
          creatorAddress: dbTok.creator ? dbTok.creator.toLowerCase() : null,
          realEth: parseFloat(dbTok.real_eth) || 0.0,
          tokensLeft: (function() {
            let tl = parseFloat(dbTok.tokens_left) || 800000000;
            if (tl > 1000000000) tl = tl / 1e18;
            return tl;
          })(),
          priceEth: 0.000000034,
          marketCapUsd: parseFloat(dbTok.market_cap_usd) || 12000,
          change24h: 14.5,
          volume24hUsd: parseFloat(dbTok.volume_24h_usd) || 3500,
          graduated: Boolean(dbTok.is_graduated),
          creatorTax: (dbTok.creator_tax_bps || 0) / 100,
          holderTax: (dbTok.holder_tax_bps || 0) / 100,
          website: finalSocials.website || null,
          twitter: finalSocials.twitter || null,
          telegram: finalSocials.telegram || null,
          youtube: finalSocials.youtube || null,
          discord: finalSocials.discord || null,
          history: [0.1, parseFloat(dbTok.real_eth) || 0.1]
        };
      });

      if (!activeToken || !tokens.some(t => (t.id || '').toLowerCase() === (activeToken.id || '').toLowerCase())) {
        activeToken = tokens[0];
      }
      renderKothBanner();
      renderTokenGrid();
      renderTerminal();
      fetchTokenTrades(activeToken);
      drawChart();
      updatePlatformStats();
    }
  } catch (err) {
    console.warn("Could not fetch tokens from DB:", err);
  }
}

function connectWebSocket() {
  try {
    wsClient = new WebSocket(WS_URL);
    wsClient.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === 'NEW_TRADE') {
        const tr = msg.trade;
        const targetToken = tokens.find(t => 
          (t.id && t.id.toLowerCase() === (tr.tokenAddress || '').toLowerCase()) || 
          (t.address && t.address.toLowerCase() === (tr.tokenAddress || '').toLowerCase()) ||
          (t.curveAddress && t.curveAddress.toLowerCase() === (tr.tokenAddress || '').toLowerCase())
        );
        const mappedTrade = {
          type: tr.isBuy ? 'buy' : 'sell',
          user: tr.trader ? (tr.trader.slice(0, 6) + '...' + tr.trader.slice(-4)) : '0x...',
          rawTrader: tr.trader,
          eth: Number(tr.ethAmount || 0),
          tokens: Number(tr.tokenAmount || 0),
          timestamp: tr.time ? new Date(tr.time).getTime() : Date.now(),
          time: 'Just now',
          txHash: tr.txHash
        };
        recordTrade(targetToken || { id: tr.tokenAddress, ticker: 'TOKEN' }, mappedTrade);
        if (targetToken) {
          if (tr.isBuy) {
            targetToken.realEth = (Number(targetToken.realEth) || 0) + Number(tr.ethAmount || 0);
          } else {
            targetToken.realEth = Math.max(0, (Number(targetToken.realEth) || 0) - Number(tr.ethAmount || 0));
          }
          if (targetToken.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET) {
            targetToken.graduated = true;
          }
          if (activeToken && (
            (activeToken.id && activeToken.id.toLowerCase() === (targetToken.id || '').toLowerCase()) ||
            (activeToken.address && activeToken.address.toLowerCase() === (targetToken.address || '').toLowerCase())
          )) {
            activeToken.realEth = targetToken.realEth;
            activeToken.graduated = targetToken.graduated;
            renderTerminal();
            drawChart();
          }
          renderTokenGrid();
          renderKothBanner();
          updatePlatformStats();
        }
      } else if (msg.type === 'TOKEN_CREATED') {
        fetchTokensFromDb();
        updatePlatformStats();
      }
    };
  } catch (e) {
    console.warn("WebSocket connection error:", e);
  }
}

// --- Real Web3 Mainnet Connection Logic ---

async function connectWallet() {
  const injectedProvider = window.ethereum || (window.bitkeep && window.bitkeep.ethereum);
  if (!injectedProvider) {
    alert("Web3 wallet not detected!\n\nPlease install MetaMask, Bitget Wallet, Rabby, or Coinbase Wallet to interact with Robinhood Chain Mainnet.");
    return;
  }

  try {
    browserProvider = new ethers.BrowserProvider(injectedProvider);
    const accounts = await browserProvider.send("eth_requestAccounts", []);
    if (!accounts || accounts.length === 0) {
      alert("No accounts authorized in wallet.");
      return;
    }

    // Check Network & prompt switch to Active Chain
    const activeChain = getActiveChain();
    const net = await browserProvider.getNetwork();
    if (Number(net.chainId) !== ACTIVE_CHAIN_ID) {
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: activeChain.chainId }],
        });
      } catch (switchError) {
        if (switchError.code === 4902 || switchError?.data?.originalError?.code === 4902) {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [getWalletChainParams(activeChain)],
          });
        } else {
          console.warn("Chain switch error:", switchError);
        }
      }
    }

    browserSigner = await browserProvider.getSigner();
    const address = await browserSigner.getAddress();

    userWallet.connected = true;
    userWallet.address = address;

    // Fetch live on-chain balances
    await refreshUserWalletData();

    // Attach listeners
    if (window.ethereum.on) {
      window.ethereum.on("accountsChanged", async (newAccounts) => {
        if (!newAccounts || newAccounts.length === 0) {
          disconnectWallet();
        } else {
          userWallet.address = newAccounts[0];
          browserSigner = await browserProvider.getSigner();
          await refreshUserWalletData();
        }
      });

      window.ethereum.on("chainChanged", (hexChainId) => {
        const nextId = parseInt(hexChainId, 16);
        if (VISIBLE_CHAIN_IDS.includes(nextId) && SUPPORTED_CHAINS[nextId] && nextId !== ACTIVE_CHAIN_ID) {
          switchActiveChain(nextId, { skipWalletPrompt: true });
        } else if (nextId === ACTIVE_CHAIN_ID) {
          refreshUserWalletData();
        }
      });
    }

    renderHeader();
    renderTerminal();
  } catch (e) {
    console.error("Wallet connection failed:", e);
    alert("Wallet connection failed: " + (e.message || "User cancelled"));
  }
}

function disconnectWallet() {
  userWallet.connected = false;
  userWallet.address = null;
  userWallet.balanceEth = 0.0;
  userWallet.holdings = {};
  userWallet.claimableRewardsEth = {};
  browserProvider = null;
  browserSigner = null;
  renderHeader();
  renderTerminal();
}

async function refreshUserWalletData() {
  if (!userWallet.connected || !browserProvider || !userWallet.address) return;

  try {
    const balWei = await browserProvider.getBalance(userWallet.address);
    userWallet.balanceEth = parseFloat(ethers.formatEther(balWei));

    // Query all on-chain tokens in parallel
    const onChainTokens = tokens.filter(t => t.address && t.address.startsWith("0x") && t.curveAddress && t.curveAddress.startsWith("0x"));

    await Promise.all(onChainTokens.map(async (t) => {
      try {
        const tokenContract = new ethers.Contract(t.address, ERC20_ABI, browserProvider);
        const curveContract = new ethers.Contract(t.curveAddress, BONDING_CURVE_ABI, browserProvider);

        const [balWei, rewardWei, realEthWei, isGrad] = await Promise.all([
          tokenContract.balanceOf(userWallet.address).catch(() => 0n),
          curveContract.getPendingHolderRewards(userWallet.address)
            .catch(() => curveContract.claimableRewards(userWallet.address))
            .catch(() => 0n),
          curveContract.realEthReserve().catch(() => null),
          curveContract.isGraduated().catch(() => null)
        ]);

        userWallet.holdings[t.id] = parseFloat(ethers.formatEther(balWei));
        userWallet.claimableRewardsEth[t.id] = parseFloat(ethers.formatEther(rewardWei));

        if (realEthWei !== null) {
          t.realEth = parseFloat(ethers.formatEther(realEthWei));
        }
        if (isGrad !== null) {
          t.graduated = Boolean(isGrad);
        }
      } catch (e) {
        console.warn(`Could not refresh data for token ${t.ticker}:`, e);
      }
    }));

    // Check total claimable rewards to toggle notification badge on nav
    let totalClaimable = 0;
    for (const key in userWallet.claimableRewardsEth) {
      totalClaimable += (userWallet.claimableRewardsEth[key] || 0);
    }
    const badge = document.getElementById("navRewardBadge");
    if (badge) {
      if (totalClaimable > 0) {
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    }

    renderHeader();
    renderTerminal();
    if (currentView === "profile") {
      renderUserProfile();
    }
  } catch (err) {
    console.warn("Error refreshing wallet data:", err);
  }
}

// --- UI Rendering Functions ---

function renderHeader() {
  const walletBtn = document.getElementById("walletConnectBtn");
  const balanceDisplay = document.getElementById("walletBalanceDisplay");

  if (userWallet.connected && userWallet.address) {
    const shortAddr = userWallet.address.slice(0, 6) + "..." + userWallet.address.slice(-4);
    walletBtn.innerHTML = `
      <span class="w-2 h-2 rounded-full bg-[#00C805] animate-ping mr-1"></span>
      <span class="font-mono text-xs font-bold text-[#00C805]">${shortAddr}</span>
    `;
    walletBtn.className = "flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#181f2c] border border-[#00C805] text-[#00C805] text-xs font-semibold hover:bg-[#1f293d] transition cursor-pointer";
    walletBtn.onclick = () => {
      const sym = getNativeSymbol();
      if (confirm(`Connected (${getActiveChain().chainName}): ${userWallet.address}\nBalance: ${userWallet.balanceEth.toFixed(4)} ${sym}\n\nDo you want to disconnect?`)) {
        disconnectWallet();
      }
    };

    if (balanceDisplay) {
      balanceDisplay.innerHTML = `<span class="text-xs text-gray-400">Balance:</span> <span class="text-xs font-mono font-bold text-white">${userWallet.balanceEth.toFixed(4)} ${getNativeSymbol()}</span>`;
      balanceDisplay.classList.remove("hidden");
    }
  } else {
    walletBtn.innerHTML = `
      <svg class="w-4 h-4 text-[#00C805]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
      <span>Connect Wallet</span>
    `;
    walletBtn.className = "flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00C805] text-black text-xs font-bold hover:bg-[#10b981] transition shadow-md shadow-[#00C805]/20 cursor-pointer";
    walletBtn.onclick = connectWallet;

    if (balanceDisplay) balanceDisplay.classList.add("hidden");
  }
}

function getTaxBadgeHtml(token) {
  if (token.creatorTax === 0 && token.holderTax === 0) {
    return `<span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">⚡ 0% Tax (Pure Fair)</span>`;
  }
  return `
    <span class="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
      ${token.creatorTax > 0 ? `👑 ${token.creatorTax}% Dev` : ''}
      ${token.creatorTax > 0 && token.holderTax > 0 ? ' • ' : ''}
      ${token.holderTax > 0 ? `💎 ${token.holderTax}% Holders` : ''}
    </span>
  `;
}

// --- Multi-View Navigation & Routing System ---
function goToHomePage() {
  switchView('explore');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchView(viewName, tokenId = null) {
  currentView = viewName;
  const viewExplore = document.getElementById("viewExplore");
  const viewToken = document.getElementById("viewToken");
  const viewProfile = document.getElementById("viewProfile");

  const navExplore = document.getElementById("navExploreBtn");
  const navToken = document.getElementById("navTokenBtn");
  const navProfile = document.getElementById("navProfileBtn");

  const activeClass = "px-3 py-1.5 rounded-full font-bold text-xs bg-[#00C805] text-black shadow-md shadow-[#00C805]/20 transition cursor-pointer flex items-center gap-1.5";
  const inactiveClass = "px-3 py-1.5 rounded-full font-bold text-xs bg-[#181f2c] hover:bg-[#222b3d] border border-gray-700 text-gray-300 transition cursor-pointer flex items-center gap-1.5";

  if (navExplore) navExplore.className = (viewName === 'explore') ? activeClass : inactiveClass;
  if (navToken) navToken.className = (viewName === 'token') ? activeClass : inactiveClass;
  if (navProfile) navProfile.className = (viewName === 'profile') ? (activeClass + " relative") : (inactiveClass + " relative");

  if (viewExplore) viewExplore.classList.add("hidden");
  if (viewToken) viewToken.classList.add("hidden");
  if (viewProfile) viewProfile.classList.add("hidden");

  if (viewName === "explore") {
    stopChartLiveTicker();
    if (viewExplore) viewExplore.classList.remove("hidden");
    if (window.location.hash !== "#explore") {
      history.replaceState(null, "", "#explore");
    }
    renderKothBanner();
    renderTokenGrid();
  } else if (viewName === "token") {
    if (viewToken) viewToken.classList.remove("hidden");
    if (tokenId) {
      const cleanId = (tokenId || '').toLowerCase();
      const found = tokens.find(t => 
        (t.id && t.id.toLowerCase() === cleanId) ||
        (t.address && t.address.toLowerCase() === cleanId) ||
        (t.ticker && t.ticker.toLowerCase() === cleanId)
      );
      if (found) activeToken = found;
    }
    if (window.location.hash !== `#token=${activeToken.id}`) {
      history.replaceState(null, "", `#token=${activeToken.id}`);
    }
    const blockscoutLink = document.getElementById("tokenBlockscoutLink");
    if (blockscoutLink) {
      blockscoutLink.href = (activeToken.address && activeToken.address.startsWith("0x"))
        ? getExplorerUrl("token", activeToken.address)
        : getExplorerBaseUrl();
    }
    const bitgetLink = document.getElementById("tokenBitgetSwapLink");
    if (bitgetLink) {
      if (activeToken.address && activeToken.address.startsWith("0x")) {
        bitgetLink.href = getBitgetSwapUrl(activeToken.address);
        bitgetLink.style.display = "inline-flex";
      } else {
        bitgetLink.style.display = "none";
      }
    }
    renderTerminal();
    fetchTokenTrades(activeToken);
    fetchTokenHolders(activeToken);
    startChartLiveTicker();
    setTimeout(drawChart, 60);
    if (userWallet.connected) {
      refreshUserWalletData();
    }
  } else if (viewName === "profile") {
    stopChartLiveTicker();
    if (viewProfile) viewProfile.classList.remove("hidden");
    if (window.location.hash !== "#profile") {
      history.replaceState(null, "", "#profile");
    }
    renderUserProfile();
    if (userWallet.connected) {
      refreshUserWalletData();
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTokenDetail(tokenId) {
  const cleanId = (tokenId || '').toLowerCase();
  const found = tokens.find(t => 
    (t.id && t.id.toLowerCase() === cleanId) ||
    (t.address && t.address.toLowerCase() === cleanId) ||
    (t.ticker && t.ticker.toLowerCase() === cleanId)
  );
  if (found) {
    activeToken = found;
  }
  switchView('token', tokenId);
}

function copyTokenShareLink() {
  const shareUrl = `${window.location.origin}${window.location.pathname}#token=${activeToken.id}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert(`Copied link to $${activeToken.ticker}!\n\n${shareUrl}`);
    }).catch(() => {
      prompt("Copy token link:", shareUrl);
    });
  } else {
    prompt("Copy token link:", shareUrl);
  }
}

function handleHashRouting() {
  const hash = window.location.hash;
  if (hash.startsWith("#token=")) {
    const tokenId = hash.replace("#token=", "").trim();
    if (tokenId) {
      openTokenDetail(tokenId);
      return;
    }
  } else if (hash === "#profile") {
    switchView("profile");
    return;
  }
  // Default to explore view if hash is #explore or empty
  if (hash === "#explore" || !hash) {
    switchView("explore");
  }
}

// --- User Profile & Token Holdings Rendering ---

function isTokenCreatedByUser(token, userAddr) {
  if (!token || !userAddr) return false;
  const cleanUser = userAddr.toLowerCase();

  // 1. Direct creatorAddress or rawCreator match
  if (token.creatorAddress && token.creatorAddress.toLowerCase() === cleanUser) return true;
  if (token.rawCreator && token.rawCreator.toLowerCase() === cleanUser) return true;

  // 2. Short address match e.g. "0x1234...abcd" or full address in creator
  if (token.creator && typeof token.creator === 'string') {
    const creatorLower = token.creator.toLowerCase();
    if (creatorLower === cleanUser) return true;
    const shortUser = (cleanUser.slice(0, 6) + '...' + cleanUser.slice(-4)).toLowerCase();
    if (creatorLower === shortUser) return true;
  }

  // 3. LocalStorage user launched registry
  try {
    const registryKey = `rh_user_launched_${cleanUser}`;
    const launchedIds = JSON.parse(localStorage.getItem(registryKey) || '[]');
    if (Array.isArray(launchedIds)) {
      const tId = (token.id || '').toLowerCase();
      const tAddr = (token.address || '').toLowerCase();
      const tCurve = (token.curveAddress || '').toLowerCase();
      if (launchedIds.some(id => id.toLowerCase() === tId || id.toLowerCase() === tAddr || id.toLowerCase() === tCurve)) {
        return true;
      }
    }
  } catch (e) {}

  return false;
}

function copyTokenShareLinkFor(tokenId, tokenTicker) {
  const url = `${window.location.origin}${window.location.pathname}#token=${tokenId}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      alert(`🔗 Share link for $${tokenTicker} copied to clipboard!\n\n${url}`);
    }).catch(() => {
      prompt("Copy token link:", url);
    });
  } else {
    prompt("Copy token link:", url);
  }
}

function renderUserProfile() {
  const container = document.getElementById("profileContainer");
  if (!container) return;

  if (!userWallet.connected || !userWallet.address) {
    container.innerHTML = `
      <div class="rounded-3xl bg-[#181f2c] border border-[#242e42] p-8 sm:p-12 text-center max-w-xl mx-auto shadow-2xl">
        <div class="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#009e04] to-[#00C805] flex items-center justify-center text-4xl mx-auto mb-5 shadow-xl shadow-[#00C805]/30">
          👤
        </div>
        <h2 class="text-2xl font-black text-white">Your Robinhood Chain Portfolio</h2>
        <p class="text-sm text-gray-400 mt-2 max-w-md mx-auto leading-relaxed">
          Connect your Web3 wallet (MetaMask, Rabby, or Coinbase Wallet) to view all the tokens you've bought, track your portfolio balances, and claim your native ETH reflection dividends in 1-Click.
        </p>
        <div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button onclick="connectWallet()" class="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#00C805] hover:bg-[#00e700] text-black font-bold text-sm shadow-xl shadow-[#00C805]/25 transition transform active:scale-95 cursor-pointer flex items-center justify-center gap-2">
            <span>⚡</span>
            <span>Connect Web3 Wallet</span>
          </button>
          <button onclick="switchView('explore')" class="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#121721] hover:bg-[#1f2737] text-gray-300 font-bold text-sm border border-gray-700 transition cursor-pointer">
            Explore Coins First
          </button>
        </div>
      </div>
    `;
    return;
  }

  // Calculate user portfolio aggregates
  const shortAddr = userWallet.address.slice(0, 6) + "..." + userWallet.address.slice(-4);
  const ethBalance = userWallet.balanceEth || 0;
  const ethValueUsd = ethBalance * ethUsdPrice;

  // Filter tokens where user holds a balance > 0
  let ownedTokens = tokens.filter(t => (userWallet.holdings[t.id] || 0) > 0);

  // Filter tokens launched / created by this user
  const launchedTokens = tokens.filter(t => isTokenCreatedByUser(t, userWallet.address));

  let totalTokenValueUsd = 0;
  let totalDividendsEth = 0;

  tokens.forEach(t => {
    const bal = userWallet.holdings[t.id] || 0;
    const reward = userWallet.claimableRewardsEth[t.id] || 0;
    if (bal > 0) {
      totalTokenValueUsd += (bal * t.priceEth * ethUsdPrice);
    }
    if (reward > 0) {
      totalDividendsEth += reward;
    }
  });

  const totalPortfolioUsd = ethValueUsd + totalTokenValueUsd;
  const totalDividendsUsd = totalDividendsEth * ethUsdPrice;

  container.innerHTML = `
    <!-- User Profile Header Banner -->
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#121721] via-[#182235] to-[#121721] border border-[#242e42] p-6 sm:p-8 shadow-xl">
      <div class="absolute -right-16 -top-16 w-56 h-56 bg-[#00C805]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#00C805] to-emerald-300 flex items-center justify-center text-2xl shadow-lg shadow-[#00C805]/20 font-black text-black">
            ${userWallet.address.slice(2, 4).toUpperCase()}
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h2 class="text-xl sm:text-2xl font-black text-white font-mono">${shortAddr}</h2>
              <button onclick="navigator.clipboard.writeText('${userWallet.address}'); alert('Address copied: ${userWallet.address}');" class="px-2 py-0.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-mono transition cursor-pointer" title="Copy Address">
                📋 Copy
              </button>
              <a href="${getExplorerUrl('address', userWallet.address)}" target="_blank" class="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-mono transition flex items-center gap-1">
                <span>Explorer</span> <span>↗</span>
              </a>
            </div>
            <div class="flex items-center gap-2 mt-1 text-xs text-gray-400">
              <span class="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Robinhood Chain Mainnet (L2)
              </span>
              <span>•</span>
              <span class="font-mono">Chain ID ${ACTIVE_CHAIN_ID}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <button onclick="refreshUserWalletData()" class="px-3.5 py-2 rounded-xl bg-[#181f2c] hover:bg-[#222b3d] border border-gray-700 text-gray-200 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer">
            <span>🔄</span> <span>Refresh Balances</span>
          </button>
          <button onclick="claimAllDividends()" class="px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md ${
            totalDividendsEth > 0 
              ? 'bg-gradient-to-r from-cyan-400 via-[#00C805] to-emerald-400 hover:opacity-95 text-black font-extrabold shadow-cyan-500/25 animate-pulse' 
              : 'bg-[#181f2c] hover:bg-[#222b3d] border border-cyan-500/30 text-cyan-300'
          }">
            <span>💎</span> <span>Claim Dividend</span>
            ${totalDividendsEth > 0 ? `<span class="px-1.5 py-0.5 rounded-md bg-black/20 text-black text-[10px] font-mono font-bold">${totalDividendsEth.toFixed(4)} ETH</span>` : ''}
          </button>
          <button onclick="openCreateModal()" class="px-4 py-2 rounded-xl bg-[#00C805] hover:bg-[#00e700] text-black text-xs font-bold shadow-md shadow-[#00C805]/20 transition cursor-pointer">
            <span>+ Launch Coin</span>
          </button>
        </div>
      </div>

      <!-- Portfolio Summary 4-Column Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6 pt-5 border-t border-gray-800/80">
        <!-- Metric 1: ETH Balance -->
        <div class="rounded-2xl bg-[#121721]/80 border border-gray-800 p-4">
          <div class="text-[11px] uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
            <span>👛</span> <span>${getNativeSymbol()} Balance</span>
          </div>
          <div class="text-base sm:text-xl font-black font-mono text-white mt-1">
            ${ethBalance.toFixed(4)} ${getNativeSymbol()}
          </div>
          <div class="text-xs text-gray-400 font-mono mt-0.5">
            ~$${ethValueUsd.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
          </div>
        </div>

        <!-- Metric 2: Total Portfolio Value -->
        <div class="rounded-2xl bg-[#121721]/80 border border-gray-800 p-4">
          <div class="text-[11px] uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
            <span>📈</span> <span>Total Portfolio</span>
          </div>
          <div class="text-base sm:text-xl font-black font-mono text-[#00C805] mt-1">
            $${totalPortfolioUsd.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
          </div>
          <div class="text-xs text-gray-400 font-mono mt-0.5">
            Tokens + ${getNativeSymbol()} Combined
          </div>
        </div>

        <!-- Metric 3: Claimable Dividends (Highlighted!) -->
        <div class="rounded-2xl bg-gradient-to-br from-cyan-950/40 to-[#121721] border border-cyan-500/30 p-4 flex flex-col justify-between">
          <div>
            <div class="text-[11px] uppercase tracking-wider text-cyan-300 font-bold flex items-center justify-between">
              <span class="flex items-center gap-1.5"><span>💎</span> <span>Claimable Dividends</span></span>
              ${totalDividendsEth > 0 ? `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>` : ''}
            </div>
            <div class="text-base sm:text-xl font-black font-mono text-cyan-300 mt-1">
              ${totalDividendsEth.toFixed(4)} ${getNativeSymbol()}
            </div>
            <div class="text-xs text-emerald-400 font-mono mt-0.5">
              ~$${totalDividendsUsd.toFixed(2)} USD Accrued
            </div>
          </div>
          <button onclick="claimAllDividends()" class="mt-3 w-full py-1.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer ${
            totalDividendsEth > 0 
              ? 'bg-gradient-to-r from-cyan-400 to-[#00C805] hover:opacity-90 text-black font-extrabold shadow-md shadow-cyan-500/25' 
              : 'bg-[#181f2c] text-gray-400 border border-gray-700 hover:text-white'
          }">
            <span>⚡</span> <span>Claim Dividend</span>
          </button>
        </div>

        <!-- Metric 4: Coins Launched -->
        <div class="rounded-2xl bg-[#121721]/80 border border-gray-800 p-4">
          <div class="text-[11px] uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
            <span>🚀</span> <span>Coins Launched</span>
          </div>
          <div class="text-base sm:text-xl font-black font-mono text-white mt-1">
            ${launchedTokens.length} Created
          </div>
          <div class="text-xs text-[#00C805] font-mono mt-0.5">
            ${ownedTokens.length} Assets Held
          </div>
        </div>
      </div>

      <!-- Unclaimed Dividends Alert Banner -->
      ${totalDividendsEth > 0 ? `
        <div class="mt-5 rounded-2xl bg-gradient-to-r from-cyan-950/60 via-[#132832] to-[#121721] border border-cyan-500/50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div class="flex items-center gap-3.5">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 text-black flex items-center justify-center text-2xl font-black shrink-0 shadow-lg shadow-cyan-500/30">
              💎
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h4 class="text-sm sm:text-base font-extrabold text-white">Unclaimed ${getNativeSymbol()} Reflection Dividends Ready!</h4>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00C805]/20 text-[#00C805] border border-[#00C805]/30">Live</span>
              </div>
              <p class="text-xs text-gray-300 mt-0.5">
                You have accrued <span class="font-mono font-bold text-cyan-300">${totalDividendsEth.toFixed(4)} ${getNativeSymbol()}</span> (~$${totalDividendsUsd.toFixed(2)} USD) in passive reflection fees from trading volume on ${getActiveChain().chainName}.
              </p>
            </div>
          </div>
          <button onclick="claimAllDividends()" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-[#00C805] to-emerald-400 hover:opacity-95 text-black font-black text-xs shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2 transition cursor-pointer transform active:scale-95 shrink-0">
            <span>⚡</span>
            <span>Claim All Dividends (${totalDividendsEth.toFixed(4)} ${getNativeSymbol()})</span>
          </button>
        </div>
      ` : ''}
    </div>

    <!-- Coins Launched by You Section -->
    <div class="mt-8">
      <div class="flex items-center justify-between mb-4">
        <div>
          <div class="flex items-center gap-2">
            <h3 class="text-lg font-bold text-white flex items-center gap-2">
              <span>🚀</span>
              <span>Coins Launched by You</span>
            </h3>
            <span class="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-[#00C805]/15 text-[#00C805] border border-[#00C805]/30">
              ${launchedTokens.length} ${launchedTokens.length === 1 ? 'Coin' : 'Coins'}
            </span>
          </div>
          <p class="text-xs text-gray-400 mt-0.5">Tokens created and deployed by your connected wallet on Robinhood Chain Mainnet</p>
        </div>
        <button onclick="openCreateModal()" class="px-3.5 py-1.5 rounded-xl bg-[#00C805] hover:bg-[#00e700] text-black font-bold text-xs shadow-md shadow-[#00C805]/20 flex items-center gap-1.5 transition cursor-pointer">
          <span>+</span> <span>Launch New Coin</span>
        </button>
      </div>

      ${launchedTokens.length === 0 ? `
        <!-- Empty State for Launched Coins -->
        <div class="rounded-2xl bg-[#181f2c]/70 border border-dashed border-[#242e42] p-8 text-center">
          <div class="text-4xl mb-3">🚀</div>
          <h4 class="text-base font-bold text-white">You Haven't Launched Any Coins Yet</h4>
          <p class="text-xs text-gray-400 max-w-md mx-auto mt-1 leading-relaxed">
            Deploy your own meme coin on Robinhood Chain in under 30 seconds! Set custom Dev & Holder taxes to earn trading fees on every swap.
          </p>
          <button onclick="openCreateModal()" class="mt-4 px-5 py-2.5 bg-gradient-to-r from-[#00C805] to-emerald-400 hover:opacity-90 text-black font-bold text-xs rounded-xl shadow-lg shadow-[#00C805]/25 transition cursor-pointer flex items-center gap-2 mx-auto">
            <span>🚀</span> <span>Launch Your First Coin Now</span>
          </button>
        </div>
      ` : `
        <!-- Launched Coins List -->
        <div class="grid grid-cols-1 gap-4">
          ${launchedTokens.map(t => {
            const math = getCurveMath(t);
            const isGraduated = math.isGraduated;
            const tokenTrades = getTradesForToken(t);
            const explorerAddr = t.address || t.curveAddress || '';
            const reward = userWallet.claimableRewardsEth[t.id] || 0;

            return `
              <div class="rounded-2xl bg-[#181f2c] hover:bg-[#1c2434] border border-[#00C805]/30 hover:border-[#00C805]/60 p-4 sm:p-5 transition shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative overflow-hidden">
                <div class="absolute -right-12 -bottom-12 w-32 h-32 bg-[#00C805]/5 rounded-full blur-2xl pointer-events-none"></div>

                <!-- Left: Token Identity & Badges -->
                <div class="flex items-center gap-3.5 cursor-pointer group" onclick="openTokenDetail('${t.id}')">
                  <div class="flex flex-col items-center shrink-0">
                    ${renderTokenIconHtml(t.icon, "w-20 h-20 sm:w-[88px] sm:h-[88px] text-4xl rounded-2xl group-hover:scale-105 transition-transform", t)}
                    ${renderTokenContractUnderLogoHtml(t)}
                  </div>
                  <div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <h4 class="text-base font-bold text-white group-hover:text-[#00C805] transition">${escapeHtml(t.name)}</h4>
                      <span class="text-xs font-mono font-bold text-[#00C805] px-2 py-0.5 rounded bg-[#00C805]/10 border border-[#00C805]/20">$${escapeHtml(t.ticker)}</span>
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        👑 You Created
                      </span>
                      ${t.creatorTax > 0 ? `
                        <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          ${t.creatorTax.toFixed(1)}% Dev Fee
                        </span>
                      ` : ''}
                      ${isGraduated ? `
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                          🎓 Graduated
                        </span>
                      ` : ''}
                    </div>

                    <div class="flex items-center gap-3 text-xs text-gray-400 mt-1">
                      <span>Price: <b class="font-mono text-gray-200">$${(t.priceEth * ethUsdPrice).toFixed(6)}</b></span>
                      <span>•</span>
                      <span>MCap: <b class="font-mono text-gray-200">$${t.marketCapUsd.toLocaleString()}</b></span>
                      <span>•</span>
                      <span>Vol: <b class="font-mono text-gray-200">$${t.volume24hUsd.toLocaleString()}</b></span>
                      <span>•</span>
                      <span>Trades: <b class="font-mono text-gray-200">${tokenTrades.length}</b></span>
                    </div>

                    <div class="mt-1.5">
                      ${renderMiniSocialsHtml(t)}
                    </div>
                  </div>
                </div>

                <!-- Middle: Bonding Curve Progress to 2.0 ETH Target -->
                <div class="bg-[#121721] p-3.5 rounded-xl border border-gray-800 min-w-[240px] flex-1 max-w-md">
                  <div class="flex items-center justify-between text-xs mb-1.5">
                    <span class="text-gray-400 text-[11px] font-medium flex items-center gap-1">
                      <span>🎯</span> <span>Bonding Progress</span>
                    </span>
                    <span class="font-mono font-bold text-white text-xs">
                      ${math.raisedEthFormatted}
                    </span>
                  </div>
                  <div class="w-full h-2.5 rounded-full bg-[#181f2c] overflow-hidden border border-gray-800 relative">
                    <div class="h-full bg-gradient-to-r from-emerald-500 via-[#00C805] to-cyan-400 rounded-full transition-all duration-500" style="width: ${math.visualBarWidth}%;"></div>
                  </div>
                  <div class="flex items-center justify-between text-[10px] text-gray-400 mt-1.5 font-mono">
                    <span class="text-[#00C805] font-bold">${math.formattedPercent} Completed</span>
                    <span>${isGraduated ? '🎉 Ready for Uniswap v4' : `${math.remainingEthFormatted} to v4`}</span>
                  </div>
                </div>

                <!-- Right: Quick Actions -->
                <div class="flex items-center gap-2 shrink-0 self-end lg:self-center flex-wrap">
                  <button onclick="addTokenToWallet('${explorerAddr}', '${escapeHtml(t.ticker)}', 18, '${escapeHtml(t.icon || '')}')" class="px-2.5 py-2 rounded-xl bg-[#121721] hover:bg-[#1a2233] text-cyan-400 hover:text-cyan-300 border border-cyan-500/30 text-xs font-mono transition flex items-center gap-1 cursor-pointer" title="Add coin with logo to Bitget / MetaMask Wallet">
                    <span>💼+</span> <span>Wallet</span>
                  </button>
                  <button onclick="copyTokenShareLinkFor('${t.id}', '${escapeHtml(t.ticker)}')" class="px-3 py-2 rounded-xl bg-[#121721] hover:bg-[#1a2233] text-gray-300 hover:text-white border border-gray-800 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Copy shareable link">
                    <span>📋</span> <span>Share</span>
                  </button>

                  ${reward > 0 ? `
                    <button onclick="claimRewards('${t.curveAddress || ''}')" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 via-[#00C805] to-emerald-400 hover:opacity-95 text-black font-extrabold text-xs shadow-md shadow-cyan-500/20 flex items-center gap-1.5 transition cursor-pointer animate-pulse" title="Claim ${reward.toFixed(5)} ETH in reflection dividends">
                      <span>💎</span> <span>Claim Dividend (${reward.toFixed(4)} ${getNativeSymbol()})</span>
                    </button>
                  ` : ''}

                  ${explorerAddr && explorerAddr.startsWith('0x') ? `
                    <a href="${getExplorerUrl('address', explorerAddr)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-2 rounded-xl bg-[#121721] hover:bg-[#1a2233] text-gray-400 hover:text-emerald-400 border border-gray-800 text-xs font-mono transition flex items-center gap-1" title="View on Blockscout">
                      <span>Explorer</span> <span>↗</span>
                    </a>
                  ` : ''}

                  <button onclick="openTokenDetail('${t.id}')" class="px-4 py-2 rounded-xl bg-[#00C805] hover:bg-[#00e700] text-black font-bold text-xs shadow-md shadow-[#00C805]/20 flex items-center gap-1 transition cursor-pointer">
                    <span>Trade & Manage</span> <span>↗</span>
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>

    <!-- Token Holdings List Section -->
    <div class="mt-8">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🪙</span>
            <span>Your Purchased Coins & Reflection Rewards</span>
          </h3>
          <p class="text-xs text-gray-400">Tokens you have acquired on Robinhood Chain with live bonding curves & reflection dividends</p>
        </div>
        <button onclick="switchView('explore')" class="text-xs text-[#00C805] hover:underline font-bold flex items-center gap-1 cursor-pointer">
          <span>+ Buy More Coins</span> <span>→</span>
        </button>
      </div>

      ${ownedTokens.length === 0 ? `
        <!-- Empty State -->
        <div class="rounded-2xl bg-[#181f2c] border border-[#242e42] p-8 text-center">
          <div class="text-4xl mb-3">🪙</div>
          <h4 class="text-base font-bold text-white">No Token Holdings Found Yet</h4>
          <p class="text-xs text-gray-400 max-w-md mx-auto mt-1 leading-relaxed">
            You don't hold any launched tokens on this wallet yet. Browse coins on our 2.0 ETH bonding curve to purchase tokens and begin receiving continuous reflection dividends!
          </p>
          <button onclick="switchView('explore')" class="mt-4 px-5 py-2.5 bg-[#00C805] hover:bg-[#00e700] text-black font-bold text-xs rounded-xl shadow-lg shadow-[#00C805]/20 transition cursor-pointer">
            Explore All Coins Now
          </button>
        </div>
      ` : `
        <!-- Token Cards List -->
        <div class="grid grid-cols-1 gap-4">
          ${ownedTokens.map(t => {
            const holding = userWallet.holdings[t.id] || 0;
            const reward = userWallet.claimableRewardsEth[t.id] || 0;
            const rewardUsd = (reward * ethUsdPrice).toFixed(2);
            const tokenValueUsd = (holding * t.priceEth * ethUsdPrice).toFixed(2);
            const math = getCurveMath(t);

            return `
              <div class="rounded-2xl bg-[#181f2c] hover:bg-[#1c2434] border border-[#242e42] hover:border-gray-700 p-4 sm:p-5 transition shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                <!-- Left: Token Info & Thumbnail -->
                <div class="flex items-center gap-3.5 cursor-pointer group" onclick="openTokenDetail('${t.id}')">
                  <div class="flex flex-col items-center shrink-0">
                    ${renderTokenIconHtml(t.icon, "w-20 h-20 sm:w-[88px] sm:h-[88px] text-4xl rounded-2xl group-hover:scale-105 transition-transform", t)}
                    ${renderTokenContractUnderLogoHtml(t)}
                  </div>
                  <div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <h4 class="text-base font-bold text-white group-hover:text-[#00C805] transition">${t.name}</h4>
                      <span class="text-xs font-mono font-bold text-[#00C805] px-2 py-0.5 rounded bg-[#00C805]/10 border border-[#00C805]/20">$${t.ticker}</span>
                      ${getTaxBadgeHtml(t)}
                    </div>
                    <div class="flex items-center gap-3 text-xs text-gray-400 mt-1">
                      <span>Price: <b class="font-mono text-gray-200">$${(t.priceEth * ethUsdPrice).toFixed(6)}</b></span>
                      <span>•</span>
                      <span>MCap: <b class="font-mono text-gray-200">$${t.marketCapUsd.toLocaleString()}</b></span>
                      <span>•</span>
                      <span class="text-purple-300 font-semibold">${math.isGraduated ? '🎓 Graduated v4' : `${math.formattedPercent} to v4`}</span>
                    </div>
                    <div class="mt-1.5">
                      ${renderMiniSocialsHtml(t)}
                    </div>
                  </div>
                </div>

                <!-- Middle: Your Holdings -->
                <div class="bg-[#121721] p-3 rounded-xl border border-gray-800 min-w-[180px]">
                  <div class="text-[10px] uppercase tracking-wider text-gray-400">Your Balance</div>
                  <div class="text-sm font-black font-mono text-[#00C805] mt-0.5">
                    ${holding.toLocaleString()} $${t.ticker}
                  </div>
                  <div class="text-[11px] font-mono text-gray-400 mt-0.5">
                    ~$${tokenValueUsd} USD
                  </div>
                </div>

                <!-- Right: Dividend Reward Box & Claim Action -->
                <div class="bg-gradient-to-r from-[#121d2d] to-[#121721] p-3 rounded-xl border border-cyan-500/30 flex items-center justify-between md:justify-end gap-4">
                  <div>
                    <div class="text-[10px] uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1">
                      <span>💎</span> <span>Claimable Dividend</span>
                    </div>
                    <div class="text-sm font-black font-mono text-white mt-0.5">
                      ${reward.toFixed(5)} ${getNativeSymbol()}
                    </div>
                    <div class="text-[10px] font-mono text-emerald-400">
                      ~$${rewardUsd} USD
                    </div>
                  </div>

                  <div class="flex items-center gap-2 flex-wrap">
                    <button onclick="addTokenToWallet('${t.address || t.id}', '${escapeHtml(t.ticker)}', 18, '${escapeHtml(t.icon || '')}')" class="px-2.5 py-2 rounded-xl bg-[#121721] hover:bg-[#1a2233] text-cyan-400 hover:text-cyan-300 border border-cyan-500/30 text-xs font-mono transition flex items-center gap-1 cursor-pointer" title="Add coin with logo to Bitget / MetaMask Wallet">
                      <span>💼+</span> <span>Wallet</span>
                    </button>

                    <button onclick="claimRewards('${t.curveAddress || ''}')" ${reward <= 0 ? 'disabled' : ''} 
                      class="px-3.5 py-2 rounded-xl font-bold text-xs transition transform active:scale-95 cursor-pointer shadow-md ${
                        reward > 0 
                          ? 'bg-gradient-to-r from-cyan-400 via-[#00C805] to-emerald-400 hover:opacity-95 text-black shadow-cyan-500/25 animate-pulse font-extrabold' 
                          : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                      }">
                      <span>⚡ Claim Dividend</span>
                    </button>

                    <button onclick="openTokenDetail('${t.id}')" class="px-3 py-2 rounded-xl bg-[#181f2c] hover:bg-[#222b3d] text-gray-300 hover:text-white border border-gray-700 font-bold text-xs transition cursor-pointer" title="Trade this token">
                      Trade ↗
                    </button>
                  </div>
                </div>

              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}

function renderKothBanner() {
  const banner = document.getElementById("kothBanner");
  if (!banner) return;
  if (!Array.isArray(tokens) || tokens.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const koth = tokens.reduce((prev, current) => (prev.realEth > current.realEth && !prev.graduated) ? prev : current);

  const math = getCurveMath(koth);

  banner.innerHTML = `
    <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#181f2c] via-[#1b263b] to-[#181f2c] border border-[#00C805]/30 hover:border-[#00C805]/60 p-4 sm:p-5 shadow-lg shadow-black/40 cursor-pointer transition" onclick="openTokenDetail('${koth.id}')">
      <div class="absolute -right-10 -bottom-10 w-44 h-44 bg-[#00C805]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex items-center gap-3.5">
          <div class="flex flex-col items-center shrink-0">
            <div class="mb-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-yellow-500/15 border border-yellow-500/30 text-yellow-400 text-[10px] sm:text-[11px] font-black uppercase tracking-wider font-mono shadow-sm">
              <span>👑</span> <span>King of the Hill</span>
            </div>
            <div class="relative">
              ${renderTokenIconHtml(koth.icon, "w-20 h-20 sm:w-24 sm:h-24 text-4xl rounded-2xl shadow-md", koth)}
            </div>
            ${renderTokenContractUnderLogoHtml(koth)}
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h2 class="text-lg sm:text-xl font-bold text-white">${koth.name}</h2>
              <span class="text-xs font-mono font-bold text-[#00C805] px-2 py-0.5 rounded bg-[#00C805]/10 border border-[#00C805]/20">$${koth.ticker}</span>
              ${getTaxBadgeHtml(koth)}
            </div>
            <p class="text-xs text-gray-400 line-clamp-1 max-w-md mt-0.5">${koth.description}</p>
          </div>
        </div>

        <div class="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-3 md:pt-0 border-gray-800">
          <div>
            <div class="text-[10px] uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <span>Uniswap v4 Migration</span>
              <span class="text-[9px] px-1.5 py-0.2 bg-purple-500/20 text-purple-300 rounded border border-purple-500/30">v4 LP</span>
            </div>
            <div class="flex items-center gap-2 mt-0.5">
              <div class="w-32 sm:w-44 bg-gray-800 h-2.5 rounded-full overflow-hidden">
                <div class="progress-fill h-full" style="width: ${math.visualBarWidth}%"></div>
              </div>
              <span class="font-mono text-xs font-bold text-[#00C805]">${math.formattedPercent}</span>
            </div>
            <div class="text-[10px] text-gray-400 mt-1">${math.raisedEthFormatted} Raised</div>
          </div>

          <button onclick="event.stopPropagation(); openTokenDetail('${koth.id}')" class="px-4 py-2 bg-[#00C805] hover:bg-[#00e700] text-black font-bold text-xs rounded-xl shadow-md transition transform active:scale-95 cursor-pointer">
            Quick Trade
          </button>
        </div>
      </div>
    </div>
  `;
  updatePlatformStats();
}

function renderTokenGrid() {
  const container = document.getElementById("tokensGrid");
  if (!container) return;

  let filtered = [...tokens];
  const searchInput = document.getElementById("searchInput")?.value.toLowerCase().trim() || "";

  if (searchInput) {
    filtered = filtered.filter(t => t.name.toLowerCase().includes(searchInput) || t.ticker.toLowerCase().includes(searchInput));
  }

  if (activeTab === "latest") {
    filtered.sort((a, b) => (b.launchIndex !== undefined ? b.launchIndex : -1) - (a.launchIndex !== undefined ? a.launchIndex : -1) || (b.createdAtTimestamp || 0) - (a.createdAtTimestamp || 0));
  } else if (activeTab === "recently_traded" || activeTab === "trending") {
    filtered.sort((a, b) => (b.volume24hUsd || 0) - (a.volume24hUsd || 0) || (b.realEth || 0) - (a.realEth || 0));
  } else if (activeTab === "marketcap") {
    filtered.sort((a, b) => (b.marketCapUsd || 0) - (a.marketCapUsd || 0));
  } else if (activeTab === "graduation") {
    filtered.sort((a, b) => (b.realEth || 0) - (a.realEth || 0));
  }

  if (filtered.length === 0) {
    const chain = getActiveChain();
    const isLive = isChainFactoryConfigured(chain.id);
    container.innerHTML = `
      <div class="col-span-full rounded-2xl bg-[#121722] border border-[#1E2638] p-8 sm:p-10 text-center">
        <div class="text-4xl mb-3">${chain.icon}</div>
        <h3 class="text-base sm:text-lg font-extrabold text-white mb-1">No tokens launched on ${chain.chainName} yet</h3>
        <p class="text-xs text-gray-400 max-w-md mx-auto mb-5">
          ${isLive
            ? `Be the first to fair-launch a meme coin on ${chain.chainName} (Chain ID ${chain.id}).`
            : `Deploy the Robin Pump Factory contract on ${chain.chainName} (Chain ID ${chain.id}) or configure an existing Factory address to start launching tokens here.`}
        </p>
        <div class="flex items-center justify-center gap-2.5 flex-wrap">
          ${isLive
            ? `<button type="button" onclick="openCreateModal()" class="px-5 py-2.5 rounded-xl bg-[#00C805] hover:bg-[#00E506] text-black font-extrabold text-xs transition shadow-md shadow-[#00C805]/20 cursor-pointer">✨ Launch First Coin</button>`
            : `<a href="deploy.html?chain=${chain.id}" class="px-5 py-2.5 rounded-xl bg-[#00C805] hover:bg-[#00E506] text-black font-extrabold text-xs transition shadow-md shadow-[#00C805]/20">🚀 Deploy Factory on ${chain.shortName}</a>
               <button type="button" onclick="promptCustomFactoryAddress()" class="px-4 py-2.5 rounded-xl bg-[#0E131E] hover:bg-[#161D2B] border border-[#1E2638] text-gray-200 font-bold text-xs transition cursor-pointer">⚙️ Set Factory Address</button>`}
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(t => {
    const math = getCurveMath(t);
    const isSelected = activeToken && activeToken.id === t.id;

    return `
      <div onclick="openTokenDetail('${t.id}')" class="group relative rounded-2xl bg-[#121722] hover:bg-[#161D2B] border ${isSelected ? 'border-[#00C805] shadow-lg shadow-[#00C805]/15' : 'border-[#1E2638]'} hover:border-[#00C805]/50 hover:shadow-xl hover:shadow-[#00C805]/5 p-4 sm:p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between hover:scale-[1.01]">
        ${t.graduated ? `<div class="absolute top-3.5 right-3.5 text-[10px] bg-purple-500/15 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full font-bold flex items-center gap-1 font-mono"><span>🦄</span> Graduated v4</div>` : ''}

        <div>
          <div class="flex items-start gap-3.5">
            <div class="flex flex-col items-center shrink-0">
              <div class="transition-transform group-hover:scale-105">
                ${renderTokenIconHtml(t.icon, "w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] text-4xl shrink-0 rounded-2xl shadow-md", t)}
              </div>
              ${renderTokenContractUnderLogoHtml(t)}
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-extrabold text-white text-base truncate group-hover:text-[#00C805] transition-colors">${t.name}</span>
                <span class="text-xs font-mono-num text-[#00C805] font-bold px-1.5 py-0.5 rounded bg-[#00C805]/10 border border-[#00C805]/20">$${t.ticker}</span>
              </div>
              <div class="text-[11px] text-gray-400 mt-0.5">By <span class="font-mono text-gray-300">${t.creator}</span></div>
              <div class="mt-2">
                ${getTaxBadgeHtml(t)}
              </div>
              <p class="text-xs text-gray-400 line-clamp-2 mt-2 leading-relaxed">${t.description}</p>
            </div>
          </div>
        </div>

        <div class="mt-4 pt-3 border-t border-gray-800/80">
          <div class="flex items-center justify-between text-xs mb-1.5">
            <span class="text-gray-400">Market Cap:</span>
            <span class="font-mono-num font-bold text-white">$${t.marketCapUsd.toLocaleString()}</span>
          </div>

          <div class="flex items-center justify-between text-xs mb-2">
            <span class="text-gray-400">Uniswap v4 Progress:</span>
            <span class="font-mono-num text-[#00C805] font-bold">${math.formattedPercent}</span>
          </div>

          <div class="w-full bg-[#080B10] h-2 rounded-full overflow-hidden p-0.5 border border-[#1E2638]">
            <div class="progress-fill h-full rounded-full" style="width: ${math.visualBarWidth}%"></div>
          </div>

          <div class="mt-3 flex items-center justify-between text-[11px] text-gray-400 gap-2">
            <span class="text-[#00C805] group-hover:underline font-bold flex items-center gap-1">
              <span>Trade & View</span> <span>→</span>
            </span>
            <div class="flex items-center gap-1.5 flex-wrap justify-end">
              ${renderMiniSocialsHtml(t)}
              ${t.holderTax > 0 ? `<span class="text-cyan-300 font-mono-num text-[10px]">💎 ${t.holderTax}%</span>` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
  updatePlatformStats();
}

function renderTerminal() {
  const math = getCurveMath(activeToken);

  document.getElementById("terminalTokenName").innerText = activeToken.name;
  document.getElementById("terminalTokenTicker").innerText = `$${activeToken.ticker}`;
  document.getElementById("terminalTokenIcon").innerHTML = `
    <div class="flex flex-col items-center">
      ${renderTokenIconHtml(activeToken.icon, "w-20 h-20 sm:w-24 sm:h-24 text-4xl rounded-2xl shadow-md", activeToken)}
      ${renderTokenContractUnderLogoHtml(activeToken, true)}
    </div>
  `;
  document.getElementById("terminalTokenDesc").innerText = activeToken.description;
  document.getElementById("terminalCreator").innerText = activeToken.creator;

  const socialsContainer = document.getElementById("terminalSocialLinks");
  if (socialsContainer) {
    socialsContainer.innerHTML = renderSocialBadgesHtml(activeToken);
  }

  const taxBadgeContainer = document.getElementById("terminalTaxBadge");
  if (taxBadgeContainer) {
    taxBadgeContainer.innerHTML = getTaxBadgeHtml(activeToken);
  }

  // Stats
  document.getElementById("terminalPriceUsd").innerText = `$${(activeToken.priceEth * ethUsdPrice).toFixed(6)}`;
  document.getElementById("terminalPriceEth").innerText = `${(activeToken.priceEth * 1e9).toFixed(2)} Gwei`;
  document.getElementById("terminalMcap").innerText = `$${activeToken.marketCapUsd.toLocaleString()}`;
  document.getElementById("terminalVolume").innerText = `$${activeToken.volume24hUsd.toLocaleString()}`;

  // Progress Bar for 2.0 ETH Target
  document.getElementById("terminalProgressPercent").innerText = math.formattedPercent;
  document.getElementById("terminalEthProgress").innerText = `${math.raisedEthFormatted} Raised`;
  document.getElementById("terminalProgressBar").style.width = `${math.visualBarWidth}%`;

  const remainingText = document.getElementById("terminalRemainingEth");
  if (remainingText) {
    if (math.isGraduated) {
      remainingText.innerHTML = `<span class="text-[#00C805] font-bold">🎉 Graduated to Uniswap v4!</span>`;
    } else {
      remainingText.innerText = `${math.remainingEthFormatted} to Uniswap v4`;
    }
  }

  const bitgetLink = document.getElementById("tokenBitgetSwapLink");
  if (bitgetLink) {
    if (activeToken.address && activeToken.address.startsWith("0x")) {
      bitgetLink.href = getBitgetSwapUrl(activeToken.address);
      bitgetLink.style.display = "inline-flex";
    } else {
      bitgetLink.style.display = "none";
    }
  }

  const initPoolBtn = document.getElementById("initUniswapPoolBtn");
  const initPoolBtnText = document.getElementById("initUniswapPoolBtnText");
  if (initPoolBtn) {
    if (activeToken.uniswapV4Pool || activeToken.isGraduated) {
      if (initPoolBtnText) initPoolBtnText.innerText = "Uniswap v4 Active";
      initPoolBtn.title = "Canonical Uniswap v4 pool is active on Robinhood Chain";
      initPoolBtn.classList.remove("text-pink-300");
      initPoolBtn.classList.add("text-emerald-400");
    } else {
      if (initPoolBtnText) initPoolBtnText.innerText = "Create Uniswap Pool";
      initPoolBtn.title = "Initialize Canonical Uniswap v4 Pool on Robinhood Chain for Bitget & DEX aggregators";
      initPoolBtn.classList.remove("text-emerald-400");
      initPoolBtn.classList.add("text-pink-300");
    }
  }

  // User holdings
  const tokenHolding = userWallet.holdings[activeToken.id] || 0;
  document.getElementById("userTokenBalance").innerText = `${tokenHolding.toLocaleString()} $${activeToken.ticker}`;

  setSwapMode(swapMode);
  renderTradeHistory();
  renderComments();
  const terminalHoldersBadge = document.getElementById("terminalHoldersCount");
  if (terminalHoldersBadge && currentTokenHolders && currentTokenHolders.length > 0) {
    terminalHoldersBadge.innerText = currentTokenHolders.length;
  }
  if (currentTokenHolders && currentTokenHolders.length > 0) {
    renderCoinPageHolders(currentTokenHolders);
  } else {
    const coinHoldersContainer = document.getElementById("coinPageHoldersList");
    if (coinHoldersContainer) {
      coinHoldersContainer.innerHTML = `
        <div class="py-6 text-center text-gray-500 text-xs bg-[#121721] rounded-xl border border-gray-800">
          <i class="fas fa-spinner fa-spin text-[#00C805] text-base mb-1.5 block"></i>
          <span>Loading token holders...</span>
        </div>`;
    }
  }
  updateSwapEstimate();
}

function renderHolderRewardsCard() {
  const container = document.getElementById("holderRewardsSection");
  if (container) {
    container.innerHTML = "";
    container.classList.add("hidden");
  }
}

async function claimRewards(targetCurveAddress = null) {
  if (!userWallet.connected || !browserSigner) {
    alert("Please connect your Web3 wallet first!");
    await connectWallet();
    if (!userWallet.connected || !browserSigner) return;
  }

  const curveToClaim = targetCurveAddress || (activeToken && activeToken.curveAddress);

  if (!curveToClaim || !curveToClaim.startsWith("0x")) {
    alert("Reflection rewards can only be claimed for live on-chain tokens deployed on Robinhood Chain Mainnet.");
    return;
  }

  try {
    let tx;
    if (curveToClaim.toLowerCase() === V4_HOOK_CONTRACT_ADDRESS.toLowerCase() || (activeToken && activeToken.isHook)) {
      const hookContract = new ethers.Contract(V4_HOOK_CONTRACT_ADDRESS, V4_HOOK_ABI, browserSigner);
      const tokenAddr = (activeToken && activeToken.address) ? activeToken.address : curveToClaim;
      const key = {
        currency0: '0x0000000000000000000000000000000000000000',
        currency1: tokenAddr,
        fee: 3000,
        tickSpacing: 60,
        hooks: V4_HOOK_CONTRACT_ADDRESS
      };
      const poolId = ethers.keccak256(
        ethers.AbiCoder.defaultAbiCoder().encode(
          ["tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks)"],
          [key]
        )
      );
      tx = await hookContract.claimHolderDividends(poolId);
    } else {
      const curveContract = new ethers.Contract(curveToClaim, BONDING_CURVE_ABI, browserSigner);
      tx = await curveContract.claimHolderRewards();
    }
    alert("Claim transaction submitted! Waiting for block confirmation on Robinhood Chain...");
    const receipt = await tx.wait();

    alert(`🎉 Successfully claimed ${getNativeSymbol()} reflection rewards!\n\nTx Hash: ${receipt.hash}\nExplorer: ${getExplorerUrl('tx', receipt.hash)}`);
    await refreshUserWalletData();
    if (typeof renderUserProfile === 'function' && currentView === 'profile') {
      renderUserProfile();
    }
  } catch (err) {
    console.error("Claim error:", err);
    alert("Failed to claim rewards: " + (err.reason || err.message || err));
  }
}

async function claimAllDividends() {
  if (!userWallet.connected || !browserSigner) {
    alert("Please connect your Web3 wallet first to claim reflection dividends!");
    await connectWallet();
    if (!userWallet.connected || !browserSigner) return;
  }

  // Find all tokens with positive claimable reflection rewards
  const eligible = [];
  for (const t of tokens) {
    const reward = userWallet.claimableRewardsEth[t.id] || 0;
    if (reward > 0 && t.curveAddress && t.curveAddress.startsWith("0x")) {
      eligible.push({ token: t, reward });
    }
  }

  if (eligible.length === 0) {
    let total = 0;
    for (const key in userWallet.claimableRewardsEth) {
      total += (userWallet.claimableRewardsEth[key] || 0);
    }
    if (total <= 0) {
      alert("ℹ️ No Claimable Dividends Yet\n\nYou currently have 0.0000 ETH in claimable dividends.\n\nReflection dividends accumulate continuously in native ETH whenever other traders swap tokens on Robinhood Chain!\n\nHold tokens with holder reflection tax to earn continuous passive rewards.");
      return;
    }
  }

  if (eligible.length === 1) {
    await claimRewards(eligible[0].token.curveAddress);
    return;
  }

  const totalEth = eligible.reduce((sum, item) => sum + item.reward, 0);
  const proceed = confirm(
    `💎 Claim Reflection Dividends\n\n` +
    `You have ${eligible.length} tokens with claimable reflection dividends totaling ~${totalEth.toFixed(5)} ETH:\n\n` +
    eligible.map(item => ` • $${item.token.ticker}: ${item.reward.toFixed(5)} ETH`).join('\n') +
    `\n\nWould you like to claim them now? (You will confirm each transaction in your Web3 wallet)`
  );

  if (!proceed) return;

  let successCount = 0;
  for (let i = 0; i < eligible.length; i++) {
    const item = eligible[i];
    try {
      const curveContract = new ethers.Contract(item.token.curveAddress, BONDING_CURVE_ABI, browserSigner);
      alert(`[Step ${i + 1}/${eligible.length}]\nPlease confirm transaction in your wallet to claim dividends for $${item.token.ticker} (~${item.reward.toFixed(5)} ETH)...`);
      const tx = await curveContract.claimHolderRewards();
      await tx.wait();
      successCount++;
    } catch (err) {
      console.error(`Failed to claim dividends for $${item.token.ticker}:`, err);
      const cont = confirm(`Claim for $${item.token.ticker} was skipped or rejected: ${(err.reason || err.message || err)}.\n\nContinue claiming remaining tokens?`);
      if (!cont) break;
    }
  }

  if (successCount > 0) {
    alert(`🎉 Successfully claimed reflection dividends for ${successCount} token(s)!\n\nYour balances will update now.`);
    await refreshUserWalletData();
    if (typeof renderUserProfile === 'function' && currentView === 'profile') {
      renderUserProfile();
    }
  }
}

window.claimRewards = claimRewards;
window.claimAllDividends = claimAllDividends;

async function initializeUniswapPoolForActiveToken() {
  if (!userWallet.connected || !browserSigner) {
    alert("Please connect your Web3 wallet (MetaMask / Bitget Wallet) first!");
    await connectWallet();
    if (!userWallet.connected || !browserSigner) return;
  }

  if (!activeToken || !activeToken.address || !activeToken.address.startsWith("0x")) {
    alert("Please select a live token deployed on Robinhood Chain first.");
    return;
  }

  const poolManagerAddress = UNISWAP_V4_POOL_MANAGER || '0x8366a39cc670b4001a1121b8f6a443a643e40951';
  const poolKey = {
    currency0: '0x0000000000000000000000000000000000000000',
    currency1: activeToken.address,
    fee: 3000,
    tickSpacing: 60,
    hooks: '0x0000000000000000000000000000000000000000'
  };

  // Initial sqrtPriceX96 for canonical pool (40,000 * 2^96 = 1.6 Billion tokens / ETH, exact bonding curve initial floor)
  const sqrtPriceX96 = 3169126500570573503741758013440000n;

  const poolManagerAbi = [
    "function initialize(tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks) key, uint160 sqrtPriceX96) external returns (int24 tick)"
  ];

  const btn = document.getElementById("initUniswapPoolBtn");
  const btnText = document.getElementById("initUniswapPoolBtnText");
  const origText = btnText ? btnText.innerText : "Create Uniswap Pool";

  try {
    if (btnText) btnText.innerText = "Confirm in Wallet...";
    const pm = new ethers.Contract(poolManagerAddress, poolManagerAbi, browserSigner);

    const tx = await pm.initialize(poolKey, sqrtPriceX96);
    if (btnText) btnText.innerText = "Creating Pool...";
    const receipt = await tx.wait();

    // Compute canonical poolId
    const poolId = ethers.keccak256(
      ethers.AbiCoder.defaultAbiCoder().encode(
        ["tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks)"],
        [poolKey]
      )
    );

    activeToken.uniswapV4Pool = poolId;
    if (btnText) btnText.innerText = "Uniswap v4 Active";
    if (btn) {
      btn.classList.remove("text-pink-300");
      btn.classList.add("text-emerald-400");
    }

    try {
      await fetch(`${BACKEND_API_URL}/tokens/${activeToken.id}/uniswap-pool`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ poolId, txHash: receipt.hash })
      });
    } catch(e) {}

    alert(`🎉 Uniswap v4 Pool Successfully Initialized on Robinhood Chain Mainnet!\n\n` +
      `Token: $${activeToken.ticker} (${activeToken.address})\n` +
      `Pool ID: ${poolId}\n` +
      `Tx Hash: ${receipt.hash}\n\n` +
      `Explorer: ${getExplorerUrl('tx', receipt.hash)}\n\n` +
      `Bitget Swap, GeckoTerminal, and DEX aggregators will now discover this pool on ${getActiveChain().chainName}!`);
  } catch (err) {
    console.error("Initialize error:", err);
    if (err.message && (err.message.includes("revert") || err.message.includes("PoolAlreadyInitialized") || err.code === "CALL_EXCEPTION")) {
      const poolId = ethers.keccak256(
        ethers.AbiCoder.defaultAbiCoder().encode(
          ["tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks)"],
          [poolKey]
        )
      );
      activeToken.uniswapV4Pool = poolId;
      if (btnText) btnText.innerText = "Uniswap v4 Active";
      if (btn) {
        btn.classList.remove("text-pink-300");
        btn.classList.add("text-emerald-400");
      }
      alert(`ℹ️ This Uniswap v4 pool is already initialized and active on Robinhood Chain!\n\nPool ID: ${poolId}`);
    } else {
      alert(`Failed to initialize Uniswap v4 pool: ${err.reason || err.message || err}`);
      if (btnText) btnText.innerText = origText;
    }
  }
}

window.initializeUniswapPoolForActiveToken = initializeUniswapPoolForActiveToken;

// --- Per-Token Trade Tape & History Management ---

function formatTimeAgo(dateString) {
  if (!dateString) return 'Just now';
  try {
    const d = new Date(dateString);
    const now = new Date();
    const diffSec = Math.floor((now - d) / 1000);
    if (diffSec < 60) return `${Math.max(1, diffSec)}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour}h ago`;
    const diffDays = Math.floor(diffHour / 24);
    return `${diffDays}d ago`;
  } catch (e) {
    return 'Recently';
  }
}

function getTradesForToken(token) {
  if (!token) return [];
  const idKey = (token.id || '').toLowerCase();
  const addrKey = (token.address || '').toLowerCase();
  const curveKey = (token.curveAddress || '').toLowerCase();
  const tickerKey = (token.ticker || '').toLowerCase();

  if (tokenTradesMap[idKey] && tokenTradesMap[idKey].length > 0) return tokenTradesMap[idKey];
  if (addrKey && tokenTradesMap[addrKey] && tokenTradesMap[addrKey].length > 0) return tokenTradesMap[addrKey];
  if (curveKey && tokenTradesMap[curveKey] && tokenTradesMap[curveKey].length > 0) return tokenTradesMap[curveKey];
  if (tickerKey && tokenTradesMap[tickerKey] && tokenTradesMap[tickerKey].length > 0) return tokenTradesMap[tickerKey];

  try {
    const cached = localStorage.getItem('rh_trades_' + idKey) || 
                   (addrKey ? localStorage.getItem('rh_trades_' + addrKey) : null) ||
                   (tickerKey ? localStorage.getItem('rh_trades_' + tickerKey) : null);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        tokenTradesMap[idKey] = parsed;
        return parsed;
      }
    }
  } catch (e) {}

  if (defaultMockTrades[idKey]) return defaultMockTrades[idKey];
  if (tickerKey && defaultMockTrades[tickerKey]) return defaultMockTrades[tickerKey];

  return [];
}

function setTokenTrades(token, tradesList) {
  if (!token) return;
  const idKey = (token.id || '').toLowerCase();
  const addrKey = (token.address || '').toLowerCase();
  const tickerKey = (token.ticker || '').toLowerCase();

  if (idKey) tokenTradesMap[idKey] = tradesList;
  if (addrKey) tokenTradesMap[addrKey] = tradesList;
  if (token.curveAddress) tokenTradesMap[token.curveAddress.toLowerCase()] = tradesList;
  if (tickerKey) tokenTradesMap[tickerKey] = tradesList;

  try {
    if (idKey) localStorage.setItem('rh_trades_' + idKey, JSON.stringify(tradesList.slice(0, 50)));
    if (addrKey) localStorage.setItem('rh_trades_' + addrKey, JSON.stringify(tradesList.slice(0, 50)));
    if (tickerKey) localStorage.setItem('rh_trades_' + tickerKey, JSON.stringify(tradesList.slice(0, 50)));
  } catch (e) {}
}

function recordTrade(token, tradeData) {
  if (!token) return;
  const idKey = (token.id || token.address || '').toLowerCase();
  const current = getTradesForToken(token);
  const updated = [tradeData, ...current.filter(t => !tradeData.txHash || t.txHash !== tradeData.txHash)];
  if (updated.length > 50) updated.pop();
  setTokenTrades(token, updated);

  recentTrades = updated;

  if (activeToken && (
    (activeToken.id && activeToken.id.toLowerCase() === idKey) ||
    (activeToken.address && activeToken.address.toLowerCase() === idKey) ||
    (activeToken.curveAddress && activeToken.curveAddress.toLowerCase() === idKey)
  )) {
    try {
      renderTradeHistory();
    } catch (e) {
      console.warn("Trade history render warning:", e);
    }
    try {
      drawChart();
    } catch (e) {
      console.warn("Chart render warning:", e);
    }
    try {
      fetchTokenHolders(activeToken);
    } catch (e) {
      console.warn("Holders update warning:", e);
    }
  }
  updatePlatformStats();
}

async function fetchTokenTrades(token) {
  if (!token) return;
  const lookupKey = (token.id || token.address || '').toLowerCase();
  if (!lookupKey) return;

  let loadedTrades = [];

  // 1. Fetch indexed trades from Cloud / Local REST API
  try {
    const res = await fetch(`${BACKEND_API_URL}/tokens/${lookupKey}/trades?chainId=${ACTIVE_CHAIN_ID}`);
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.trades) && data.trades.length > 0) {
        loadedTrades = data.trades.map(t => {
          const parsedTs = t.timestamp ? new Date(t.timestamp).getTime() : Date.now();
          return {
            type: (t.is_buy === 1 || t.is_buy === true || t.type === 'buy') ? 'buy' : 'sell',
            user: t.trader ? (t.trader.slice(0, 6) + '...' + t.trader.slice(-4)) : '0x...',
            rawTrader: t.trader,
            eth: Number(t.eth_amount || t.eth || 0),
            tokens: Number(t.token_amount || t.tokens || 0),
            timestamp: isNaN(parsedTs) ? Date.now() : parsedTs,
            time: formatTimeAgo(t.timestamp),
            txHash: t.tx_hash
          };
        });
      }
    }
  } catch (e) {
    // Backend offline or unreachable
  }

  // 2. Fallback to PHP trades.php (for cPanel robinpump.world)
  if (loadedTrades.length === 0) {
    try {
      const phpUrl = `/trades.php?token=${encodeURIComponent(lookupKey)}&ticker=${encodeURIComponent(token.ticker || '')}`;
      const res = await fetch(phpUrl);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.trades) && data.trades.length > 0) {
          loadedTrades = data.trades.map(t => {
            const parsedTs = t.timestamp ? new Date(t.timestamp).getTime() : Date.now();
            return {
              type: (t.is_buy === 1 || t.is_buy === true || t.type === 'buy') ? 'buy' : 'sell',
              user: t.trader ? (t.trader.slice(0, 6) + '...' + t.trader.slice(-4)) : '0x...',
              rawTrader: t.trader,
              eth: Number(t.eth_amount || t.eth || 0),
              tokens: Number(t.token_amount || t.tokens || 0),
              timestamp: isNaN(parsedTs) ? Date.now() : parsedTs,
              time: formatTimeAgo(t.timestamp),
              txHash: t.tx_hash
            };
          });
        }
      }
    } catch (e) {}
  }

  // 3. Fallback / Sync real on-chain curve reserve
  if (token.curveAddress && token.curveAddress.startsWith('0x') && rpcProvider) {
    try {
      const curveContract = new ethers.Contract(token.curveAddress, BONDING_CURVE_ABI, rpcProvider);
      const currentReserveWei = await curveContract.realEthReserve();
      const currentReserve = Number(ethers.formatEther(currentReserveWei));
      if (Math.abs(currentReserve - (token.realEth || 0)) > 0.000000001) {
        token.realEth = currentReserve;
      }
    } catch (err) {}
  }

  if (loadedTrades.length > 0) {
    loadedTrades.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    setTokenTrades(token, loadedTrades);
  }

  renderTradeHistory();
  drawChart();
}

function renderTradeHistory() {
  const container = document.getElementById("tradeHistoryContainer");
  if (!container) return;

  const currentToken = activeToken || tokens[0];
  const ticker = currentToken ? currentToken.ticker : "TOKEN";

  // Update header badges
  const tokenBadge = document.getElementById("tradeTapeTokenBadge");
  if (tokenBadge) {
    tokenBadge.innerText = `($${ticker})`;
  }

  const explorerLink = document.getElementById("tradeTapeExplorerLink");
  if (explorerLink) {
    const explorerTarget = currentToken.curveAddress || currentToken.address;
    if (explorerTarget && explorerTarget.startsWith("0x")) {
      explorerLink.href = `${getExplorerUrl('address', explorerTarget)}#transactions`;
      explorerLink.style.display = "inline";
    } else {
      explorerLink.href = getExplorerBaseUrl();
    }
  }

  const trades = getTradesForToken(currentToken);
  const countBadge = document.getElementById("tradeTapeCountBadge");
  if (countBadge) {
    countBadge.innerText = `${trades.length} ${trades.length === 1 ? 'Trade' : 'Trades'}`;
  }

  if (trades.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center py-10 text-center text-gray-500">
        <div class="text-3xl mb-2">⏳</div>
        <p class="text-xs font-semibold text-gray-300">No trades yet on $${escapeHtml(ticker)}</p>
        <p class="text-[11px] text-gray-500 mt-1">Be the first to trade on this bonding curve!</p>
      </div>`;
    return;
  }

  container.innerHTML = trades.map(trade => {
    const isBuy = trade.type === 'buy';
    const ethFormatted = typeof trade.eth === 'number' ? trade.eth.toFixed(4) : trade.eth;
    const tokensFormatted = trade.tokens ? Math.floor(trade.tokens).toLocaleString() : '--';
    const traderAddr = trade.rawTrader || trade.user;
    const traderShort = trade.user || (traderAddr.length > 10 ? traderAddr.slice(0, 6) + '...' + traderAddr.slice(-4) : traderAddr);

    return `
      <div class="flex items-center justify-between text-xs py-2 px-2.5 border-b border-[#1E2638]/70 font-mono-num hover:bg-[#161D2B] transition rounded-xl">
        <div class="flex items-center gap-2">
          <span class="px-2 py-0.5 rounded text-[10px] font-extrabold ${isBuy ? 'bg-[#00C805]/15 text-[#00C805] border border-[#00C805]/30' : 'bg-[#FF3B57]/15 text-[#FF3B57] border border-[#FF3B57]/30'}">
            ${trade.type.toUpperCase()}
          </span>
          <a href="${getExplorerUrl('address', escapeHtml(traderAddr))}" target="_blank" rel="noopener noreferrer" class="text-gray-300 hover:text-white hover:underline transition font-mono">
            ${escapeHtml(traderShort)}
          </a>
        </div>
        <div class="text-right">
          <div class="text-white font-medium flex items-center justify-end gap-1.5 font-mono-num">
            <span>${tokensFormatted} ${escapeHtml(ticker)}</span>
            <span class="text-gray-400 text-[10px]">(${ethFormatted} ${getNativeSymbol()})</span>
          </div>
          <div class="flex items-center justify-end gap-2 text-[10px] text-gray-500 mt-0.5">
            <span>${escapeHtml(trade.time || 'Just now')}</span>
            ${trade.txHash ? `
              <a href="${getExplorerUrl('tx', trade.txHash)}" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:text-emerald-300 hover:underline">
                tx ↗
              </a>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderComments() {
  const container = document.getElementById("commentsContainer");
  if (!container) return;

  const commentsBadge = document.getElementById("tokenCommentsTabCount");
  if (commentsBadge) {
    commentsBadge.innerText = comments ? comments.length : 0;
  }

  container.innerHTML = comments.map(c => `
    <div class="flex items-start gap-2.5 text-xs py-2 border-b border-gray-800/40">
      <span class="text-xl p-1 bg-[#121721] rounded-lg border border-gray-800">${c.avatar}</span>
      <div class="flex-1">
        <div class="flex items-center justify-between">
          <span class="font-bold text-gray-200">${c.user}</span>
          <span class="text-[10px] text-gray-500">${c.time}</span>
        </div>
        <p class="text-gray-300 mt-1 leading-relaxed">${c.text}</p>
      </div>
    </div>
  `).join("");
}

// --- Token Tabs Switcher & Real-Time Token Holders Engine ---

let currentTokenTab = 'trades'; // 'trades' | 'holders' | 'chat'
let currentTokenHolders = [];
let holderSearchQuery = '';

function switchTokenTab(tabName) {
  currentTokenTab = tabName || 'trades';

  const tabBtnTrades = document.getElementById('tabBtnTrades');
  const tabBtnHolders = document.getElementById('tabBtnHolders');
  const tabBtnChat = document.getElementById('tabBtnChat');

  const tabTrades = document.getElementById('tokenTabTrades');
  const tabHolders = document.getElementById('tokenTabHolders');
  const tabChat = document.getElementById('tokenTabChat');

  const activeBtnClass = 'px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer bg-[#00C805] text-black shadow-md';
  const inactiveBtnClass = 'px-3.5 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-white transition flex items-center gap-1.5 cursor-pointer bg-transparent';

  [
    { name: 'trades', btn: tabBtnTrades, pane: tabTrades },
    { name: 'holders', btn: tabBtnHolders, pane: tabHolders },
    { name: 'chat', btn: tabBtnChat, pane: tabChat }
  ].forEach(t => {
    if (!t.btn || !t.pane) return;
    if (t.name === currentTokenTab) {
      t.btn.className = activeBtnClass;
      t.pane.classList.remove('hidden');
      if (t.name === 'chat') {
        t.pane.classList.add('flex');
      } else {
        t.pane.classList.add('block');
      }
    } else {
      t.btn.className = inactiveBtnClass;
      t.pane.classList.add('hidden');
      t.pane.classList.remove('block', 'flex');
    }
  });

  if (currentTokenTab === 'holders') {
    if (!currentTokenHolders || currentTokenHolders.length === 0) {
      fetchTokenHolders(activeToken);
    } else {
      filterHoldersList(holderSearchQuery);
    }
  } else if (currentTokenTab === 'trades') {
    renderTradeHistory();
  } else if (currentTokenTab === 'chat') {
    renderComments();
  }
}

async function refreshActiveTokenHoldersAndTrades() {
  if (!activeToken) return;
  const refreshBtn = event?.currentTarget || event?.target;
  if (refreshBtn) refreshBtn.classList.add('animate-spin');
  try {
    await Promise.allSettled([
      fetchTokenTrades(activeToken),
      fetchTokenHolders(activeToken)
    ]);
  } finally {
    if (refreshBtn) refreshBtn.classList.remove('animate-spin');
  }
}

function copyHolderAddress(address, btnElementId) {
  if (!address) return;
  const doCopy = () => {
    const btn = document.getElementById(btnElementId);
    if (btn) {
      const originalHtml = btn.innerHTML;
      btn.innerHTML = `<span class="text-[#00C805] font-bold text-[10px]">✓</span>`;
      setTimeout(() => {
        btn.innerHTML = originalHtml;
      }, 1500);
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(address).then(doCopy).catch(() => {
      prompt("Copy wallet address:", address);
    });
  } else {
    prompt("Copy wallet address:", address);
  }
}

async function fetchTokenHolders(token) {
  if (!token) token = activeToken || tokens[0];
  if (!token) return;

  const lookupKey = (token.id || token.address || '').toLowerCase();
  const curveAddr = (token.curveAddress || '').toLowerCase();
  const creatorAddr = (token.creatorAddress || token.creator || '').toLowerCase();
  const userAddr = (userWallet && userWallet.address) ? userWallet.address.toLowerCase() : '';
  const dexRouterAddr = (V4_ROUTER_ADDRESS || '0x00c5fc8CD66B9b0D9C021D2329AEAB05b9aEfB10').toLowerCase();
  const tokenSupply = AMM_PARAMS.TOTAL_SUPPLY || 1_000_000_000;

  // Set explorer link in holders tab header
  const blockscoutLink = document.getElementById("tokenBlockscoutHoldersLink");
  if (blockscoutLink) {
    if (token.address && token.address.startsWith("0x")) {
      blockscoutLink.href = getExplorerUrl("token", token.address);
    } else if (token.curveAddress && token.curveAddress.startsWith("0x")) {
      blockscoutLink.href = getExplorerUrl("address", token.curveAddress);
    } else {
      blockscoutLink.href = getExplorerBaseUrl();
    }
  }

  const holdersMap = new Map();

  // 1. Fetch from local backend API (/api/tokens/:id/holders)
  try {
    const res = await fetch(`${BACKEND_API_URL}/tokens/${lookupKey}/holders?chainId=${ACTIVE_CHAIN_ID}`);
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.holders)) {
        data.holders.forEach(h => {
          const raw = (h.trader || '').toLowerCase();
          if (raw && raw.startsWith('0x')) {
            holdersMap.set(raw, {
              address: h.trader,
              balance: Number(h.balance || 0),
              tradesCount: Number(h.total_trades || 0),
              lastTradeTime: h.last_trade_time
            });
          }
        });
      }
    }
  } catch (e) {
    // Backend offline / local fallback
  }

  // 2. Fallback to PHP trades.php (?action=holders)
  if (holdersMap.size === 0) {
    try {
      const phpUrl = `/trades.php?action=holders&token=${encodeURIComponent(lookupKey)}&ticker=${encodeURIComponent(token.ticker || '')}`;
      const res = await fetch(phpUrl);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.holders)) {
          data.holders.forEach(h => {
            const raw = (h.trader || '').toLowerCase();
            if (raw && raw.startsWith('0x')) {
              holdersMap.set(raw, {
                address: h.trader,
                balance: Number(h.balance || 0),
                tradesCount: 0,
                lastTradeTime: null
              });
            }
          });
        }
      }
    } catch (e) {}
  }

  // 3. Aggregate all traders from local trade tape history
  const localTrades = getTradesForToken(token) || [];
  const localBalances = {};
  localTrades.forEach(t => {
    const trader = (t.rawTrader || t.user || '').toLowerCase();
    if (!trader || !trader.startsWith('0x')) return;
    if (!localBalances[trader]) localBalances[trader] = 0;
    const tokensCount = Number(t.tokens || 0);
    if (t.type === 'buy' || t.is_buy === 1 || t.is_buy === true) {
      localBalances[trader] += tokensCount;
    } else {
      localBalances[trader] -= tokensCount;
    }
  });

  for (const [traderAddr, bal] of Object.entries(localBalances)) {
    if (!holdersMap.has(traderAddr)) {
      holdersMap.set(traderAddr, {
        address: traderAddr,
        balance: Math.max(0, bal),
        tradesCount: 1,
        lastTradeTime: null
      });
    }
  }

  // 4. Bonding Curve Reserve Allocation
  // Pre-graduation: holds tokensLeft (up to 800M). Post-graduation: 0.
  const isGraduated = !!(token.isGraduated || (token.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET));
  const curveTokens = isGraduated ? 0 : (typeof token.tokensLeft === 'number' ? token.tokensLeft : 800_000_000);
  if (curveAddr && curveAddr.startsWith('0x')) {
    holdersMap.set(curveAddr, {
      address: token.curveAddress,
      balance: curveTokens,
      isCurve: true
    });
  }

  // 5. Uniswap v4 Liquidity Pool Allocation (200,000,000 tokens upon graduation)
  if (isGraduated) {
    const poolAddr = token.uniswapV4Pool || dexRouterAddr;
    holdersMap.set(poolAddr.toLowerCase(), {
      address: poolAddr,
      balance: 200_000_000,
      isDex: true
    });
  }

  // 6. Creator Wallet Check
  if (creatorAddr && creatorAddr.startsWith('0x')) {
    if (!holdersMap.has(creatorAddr)) {
      holdersMap.set(creatorAddr, {
        address: token.creatorAddress || token.creator,
        balance: 0,
        isCreator: true
      });
    } else {
      holdersMap.get(creatorAddr).isCreator = true;
    }
  }

  // 7. Connected User Wallet Check
  if (userAddr && userAddr.startsWith('0x')) {
    const userHolding = (userWallet.holdings && userWallet.holdings[token.id]) ? Number(userWallet.holdings[token.id]) : 0;
    if (!holdersMap.has(userAddr)) {
      if (userHolding > 0) {
        holdersMap.set(userAddr, {
          address: userWallet.address,
          balance: userHolding,
          isUser: true
        });
      }
    } else {
      holdersMap.get(userAddr).isUser = true;
      if (userHolding > 0 && holdersMap.get(userAddr).balance === 0) {
        holdersMap.get(userAddr).balance = userHolding;
      }
    }
  }

  // 8. Live On-Chain Balance Verification via RPC Provider
  if (rpcProvider && token.address && token.address.startsWith('0x')) {
    try {
      const tokenContract = new ethers.Contract(token.address, ERC20_ABI, rpcProvider);
      const addressesToQuery = Array.from(holdersMap.keys()).filter(a => a && a.startsWith('0x')).slice(0, 30);
      
      const balanceQueries = addressesToQuery.map(async (addr) => {
        try {
          const balWei = await tokenContract.balanceOf(addr);
          const balParsed = Number(ethers.formatEther(balWei));
          const h = holdersMap.get(addr);
          if (h) {
            h.balance = balParsed;
            h.onChainVerified = true;
          }
        } catch (e) {
          // Keep existing estimate on query failure
        }
      });
      await Promise.allSettled(balanceQueries);
    } catch (e) {
      console.warn("Live on-chain holder balances query note:", e);
    }
  }

  // 9. Process, Sort, and Tag Holders
  let processedHolders = Array.from(holdersMap.values()).filter(h => h.balance > 0.0001);
  processedHolders.sort((a, b) => b.balance - a.balance);

  const ethPrice = token.priceEth || 0;
  const ethUsd = ethUsdPrice || AMM_PARAMS.ETH_PRICE_USD || 4200;

  processedHolders.forEach((h, index) => {
    h.rank = index + 1;
    h.percentage = (h.balance / tokenSupply) * 100;
    h.usdValue = h.balance * ethPrice * ethUsd;

    h.tags = [];
    const lower = (h.address || '').toLowerCase();
    if (curveAddr && lower === curveAddr) {
      h.tags.push({ label: '🏦 Bonding Curve', style: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' });
    }
    if ((dexRouterAddr && lower === dexRouterAddr) || (token.uniswapV4Pool && lower === token.uniswapV4Pool.toLowerCase())) {
      h.tags.push({ label: '🦄 Uniswap v4 Pool', style: 'bg-pink-500/15 text-pink-300 border-pink-500/30' });
    }
    if (creatorAddr && lower === creatorAddr) {
      h.tags.push({ label: '👑 Dev / Creator', style: 'bg-amber-500/15 text-amber-300 border-amber-500/30' });
    }
    if (userAddr && lower === userAddr) {
      h.tags.push({ label: '💎 You', style: 'bg-[#00C805]/15 text-[#00C805] border-[#00C805]/30' });
    }
  });

  currentTokenHolders = processedHolders;

  // 10. Update Overview Metrics
  const totalCount = processedHolders.length;
  const terminalHoldersBadge = document.getElementById("terminalHoldersCount");
  if (terminalHoldersBadge) terminalHoldersBadge.innerText = totalCount;

  const tabHoldersCount = document.getElementById("tokenHoldersTabCount");
  if (tabHoldersCount) tabHoldersCount.innerText = totalCount;

  const overviewTotal = document.getElementById("holdersTotalCount");
  if (overviewTotal) overviewTotal.innerText = totalCount;

  // Curve Percentage
  const curveHolder = processedHolders.find(h => (h.address || '').toLowerCase() === curveAddr);
  const curveBal = curveHolder ? curveHolder.balance : (isGraduated ? 0 : curveTokens);
  const curvePct = (curveBal / tokenSupply) * 100;

  const overviewCurvePct = document.getElementById("holdersCurvePercent");
  if (overviewCurvePct) {
    overviewCurvePct.innerText = isGraduated ? "0.00% (Graduated)" : `${curvePct.toFixed(2)}%`;
  }
  const overviewCurveAmt = document.getElementById("holdersCurveAmount");
  if (overviewCurveAmt) {
    overviewCurveAmt.innerText = `${Math.floor(curveBal).toLocaleString()} tokens`;
  }

  // Top 10 Concentration (excluding bonding curve)
  const nonCurveHolders = processedHolders.filter(h => (h.address || '').toLowerCase() !== curveAddr);
  const top10Bal = nonCurveHolders.slice(0, 10).reduce((acc, h) => acc + h.balance, 0);
  const top10Pct = (top10Bal / tokenSupply) * 100;

  const overviewTop10 = document.getElementById("holdersTop10Percent");
  if (overviewTop10) {
    overviewTop10.innerText = `${top10Pct.toFixed(2)}%`;
  }

  // Update Coin Page Holder Section Metrics
  const coinCurvePct = document.getElementById("coinPageCurveSupplyPct");
  if (coinCurvePct) {
    coinCurvePct.innerText = isGraduated ? "0.00% (Graduated)" : `${curvePct.toFixed(2)}%`;
  }
  const coinTop10Pct = document.getElementById("coinPageTop10SupplyPct");
  if (coinTop10Pct) {
    coinTop10Pct.innerText = `${top10Pct.toFixed(2)}%`;
  }
  const coinHoldersTotal = document.getElementById("coinPageHoldersTotalBadge");
  if (coinHoldersTotal) {
    coinHoldersTotal.innerText = totalCount;
  }

  // Render both coin page section and full table
  renderCoinPageHolders(processedHolders);
  filterHoldersList(holderSearchQuery);
}

function filterHoldersList(query) {
  holderSearchQuery = (query || '').trim().toLowerCase();
  let filtered = currentTokenHolders;

  if (holderSearchQuery) {
    filtered = currentTokenHolders.filter(h => {
      const addr = (h.address || '').toLowerCase();
      const hasTag = h.tags && h.tags.some(t => t.label.toLowerCase().includes(holderSearchQuery));
      const rankStr = `#${h.rank}`;
      return addr.includes(holderSearchQuery) || hasTag || rankStr === holderSearchQuery;
    });
  }

  const filteredBadge = document.getElementById("holdersFilteredCount");
  if (filteredBadge) {
    filteredBadge.innerText = filtered.length;
  }

  renderHoldersList(filtered);
}

function renderHoldersList(holders) {
  const container = document.getElementById("holdersListContainer");
  if (!container) return;

  const currentToken = activeToken || tokens[0];
  const ticker = currentToken ? currentToken.ticker : "TOKEN";

  if (!holders || holders.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-center text-gray-500 bg-[#121721] rounded-2xl border border-gray-800">
        <div class="text-3xl mb-2">🔍</div>
        <p class="text-xs font-semibold text-gray-300">No token holders found</p>
        <p class="text-[11px] text-gray-500 mt-1 max-w-xs">
          ${holderSearchQuery ? `No holders match query "${escapeHtml(holderSearchQuery)}". Clear your search to view all holders.` : 'Be the first to trade on this bonding curve to become the top holder!'}
        </p>
      </div>`;
    return;
  }

  const rowsHtml = holders.map(h => {
    let rankBadge = `<span class="font-mono font-bold text-gray-400">#${h.rank}</span>`;
    if (h.rank === 1) {
      rankBadge = `<span class="px-2 py-0.5 rounded-lg bg-amber-400/20 text-amber-300 font-bold border border-amber-400/30 text-xs flex items-center gap-1">🥇 #1</span>`;
    } else if (h.rank === 2) {
      rankBadge = `<span class="px-2 py-0.5 rounded-lg bg-slate-300/20 text-slate-200 font-bold border border-slate-300/30 text-xs flex items-center gap-1">🥈 #2</span>`;
    } else if (h.rank === 3) {
      rankBadge = `<span class="px-2 py-0.5 rounded-lg bg-amber-700/20 text-amber-500 font-bold border border-amber-700/30 text-xs flex items-center gap-1">🥉 #3</span>`;
    }

    const shortAddr = h.address ? (h.address.slice(0, 6) + '...' + h.address.slice(-4)) : '0x...';
    const copyBtnId = `copyHolder_${h.rank}_${(h.address || '').slice(-4)}`;

    const tagsHtml = (h.tags || []).map(t => `
      <span class="px-2 py-0.5 rounded text-[10px] font-bold border ${t.style}">
        ${t.label}
      </span>
    `).join(' ');

    const formattedAmount = Math.floor(h.balance).toLocaleString();
    const formattedPercent = h.percentage.toFixed(2);
    const formattedUsd = h.usdValue >= 1 ? `$${h.usdValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : (h.usdValue > 0 ? `$${h.usdValue.toFixed(4)}` : '$0.00');

    let barColor = 'bg-[#00C805]';
    if (h.isCurve) barColor = 'bg-cyan-400';
    else if (h.isDex) barColor = 'bg-pink-400';
    else if (h.isCreator) barColor = 'bg-amber-400';

    return `
      <div class="flex items-center justify-between gap-3 p-3 bg-[#121721] hover:bg-[#1a2333]/90 transition rounded-xl border border-gray-800/70 text-xs">
        <!-- Left: Rank & Wallet Info -->
        <div class="flex items-center gap-3 min-w-[170px] sm:min-w-[220px]">
          <div class="w-14 flex items-center justify-center flex-shrink-0">
            ${rankBadge}
          </div>
          <div class="space-y-1">
            <div class="flex items-center gap-2 flex-wrap">
              <a href="${getExplorerUrl('address', escapeHtml(h.address))}" target="_blank" rel="noopener noreferrer" class="font-mono text-gray-200 hover:text-white hover:underline font-bold flex items-center gap-1" title="View address on Blockscout">
                <span>${escapeHtml(shortAddr)}</span>
                <span class="text-[10px] text-emerald-400">↗</span>
              </a>
              <button id="${copyBtnId}" onclick="copyHolderAddress('${escapeHtml(h.address)}', '${copyBtnId}')" type="button" class="text-gray-500 hover:text-white transition cursor-pointer text-[11px]" title="Copy address">
                📋
              </button>
            </div>
            ${tagsHtml ? `<div class="flex items-center gap-1 flex-wrap">${tagsHtml}</div>` : ''}
          </div>
        </div>

        <!-- Center / Right: Balance & Value -->
        <div class="text-right flex-1 min-w-[120px]">
          <div class="text-white font-mono font-bold">
            ${formattedAmount} <span class="text-gray-400 font-normal text-[11px]">$${escapeHtml(ticker)}</span>
          </div>
          <div class="text-[10px] text-gray-400 font-mono mt-0.5">
            ≈ ${formattedUsd}
          </div>
        </div>

        <!-- Right: % of Supply Bar -->
        <div class="w-24 sm:w-36 flex flex-col items-end flex-shrink-0">
          <span class="font-mono font-bold text-gray-200 text-xs">${formattedPercent}%</span>
          <div class="w-full bg-gray-800/80 rounded-full h-1.5 mt-1 overflow-hidden">
            <div class="${barColor} h-1.5 rounded-full" style="width: ${Math.min(100, Math.max(1, h.percentage))}%"></div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="space-y-2">
      <!-- Header row on tablet/desktop -->
      <div class="hidden sm:flex items-center justify-between text-[10px] uppercase font-bold text-gray-400 px-3 pb-1 tracking-wider">
        <div class="w-14 text-center">Rank</div>
        <div class="flex-1 pl-4">Wallet Address & Role</div>
        <div class="w-40 text-right">Holding Balance</div>
        <div class="w-36 text-right">Supply Share</div>
      </div>
      ${rowsHtml}
    </div>
  `;
}

function renderCoinPageHolders(holders) {
  const container = document.getElementById("coinPageHoldersList");
  if (!container) return;

  const currentToken = activeToken || tokens[0];
  const ticker = currentToken ? currentToken.ticker : "TOKEN";

  if (!holders || holders.length === 0) {
    container.innerHTML = `
      <div class="py-6 text-center text-gray-500 text-xs bg-[#121721] rounded-xl border border-gray-800">
        <span>No holders recorded yet.</span>
      </div>`;
    return;
  }

  // Display top holders on the coin page section
  const topHolders = holders.slice(0, 8);

  container.innerHTML = topHolders.map(h => {
    let rankBadge = `<span class="font-mono text-gray-400 font-bold text-[11px]">#${h.rank}</span>`;
    if (h.rank === 1) rankBadge = `<span class="text-amber-400 font-bold text-xs">🥇 #1</span>`;
    else if (h.rank === 2) rankBadge = `<span class="text-slate-300 font-bold text-xs">🥈 #2</span>`;
    else if (h.rank === 3) rankBadge = `<span class="text-amber-600 font-bold text-xs">🥉 #3</span>`;

    const shortAddr = h.address ? (h.address.slice(0, 6) + '...' + h.address.slice(-4)) : '0x...';

    let roleTag = '';
    if (h.isCurve) {
      roleTag = `<span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Bonding Curve</span>`;
    } else if (h.isDex) {
      roleTag = `<span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-pink-500/15 text-pink-300 border border-pink-500/30">Uniswap v4</span>`;
    } else if (h.isCreator) {
      roleTag = `<span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">Dev</span>`;
    } else if (h.isUser) {
      roleTag = `<span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#00C805]/15 text-[#00C805] border border-[#00C805]/30">You</span>`;
    }

    let barColor = 'bg-[#00C805]';
    if (h.isCurve) barColor = 'bg-cyan-400';
    else if (h.isDex) barColor = 'bg-pink-400';
    else if (h.isCreator) barColor = 'bg-amber-400';

    const formattedAmount = Math.floor(h.balance).toLocaleString();
    const formattedPercent = h.percentage.toFixed(2);

    return `
      <div class="p-2.5 bg-[#0E131E] hover:bg-[#161D2B] transition rounded-xl border border-[#1E2638] text-xs">
        <div class="flex items-center justify-between mb-1">
          <div class="flex items-center gap-1.5 truncate">
            <span class="w-8 shrink-0">${rankBadge}</span>
            <a href="${getExplorerUrl('address', escapeHtml(h.address))}" target="_blank" rel="noopener noreferrer" class="font-mono text-gray-200 hover:text-white hover:underline text-[11px] truncate" title="${escapeHtml(h.address)}">
              ${escapeHtml(shortAddr)}
            </a>
            ${roleTag}
          </div>
          <div class="text-right shrink-0">
            <span class="font-mono-num font-extrabold px-2 py-0.5 rounded-lg border text-xs bg-[#00C805]/15 text-[#00C805] border-[#00C805]/30">
              ${formattedPercent}%
            </span>
          </div>
        </div>
        <div class="flex items-center justify-between text-[10px] text-gray-400 font-mono-num mb-1">
          <span>${formattedAmount} $${escapeHtml(ticker)}</span>
          <span>${h.usdValue >= 1 ? '$' + Math.round(h.usdValue).toLocaleString() : (h.usdValue > 0 ? '$' + h.usdValue.toFixed(2) : '$0')}</span>
        </div>
        <div class="w-full bg-[#080B10] rounded-full h-1.5 overflow-hidden border border-[#1E2638]/60">
          <div class="${barColor} h-1.5 rounded-full" style="width: ${Math.min(100, Math.max(1, h.percentage))}%"></div>
        </div>
      </div>
    `;
  }).join("");

  const totalBadge = document.getElementById("coinPageHoldersTotalBadge");
  if (totalBadge) totalBadge.innerText = holders.length;
}

// --- Interactive Token Chart Engine ---

function formatPriceString(p) {
  if (p === undefined || p === null || isNaN(p)) return "0.00";
  if (p >= 1) return p.toFixed(2);
  if (p >= 0.01) return p.toFixed(4);
  if (p >= 0.0001) return p.toFixed(6);
  return p.toFixed(8);
}

let chartTimeframe = '1m';
let currentChartData = { points: [] };
let isChartHoverListenerAttached = false;
let chartLiveTickerInterval = null;

function updateChartLiveBadge() {
  const badgeText = document.getElementById("chartLiveTimeText");
  if (!badgeText) return;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  badgeText.innerText = `Live • ${timeStr}`;
}

function startChartLiveTicker() {
  if (chartLiveTickerInterval) clearInterval(chartLiveTickerInterval);
  updateChartLiveBadge();

  chartLiveTickerInterval = setInterval(async () => {
    if (currentView !== 'token' || !activeToken || document.hidden) return;

    updateChartLiveBadge();

    // Check on-chain reserve directly from RPC for live accuracy
    if (activeToken.curveAddress && activeToken.curveAddress.startsWith('0x') && rpcProvider) {
      try {
        const curveContract = new ethers.Contract(activeToken.curveAddress, BONDING_CURVE_ABI, rpcProvider);
        const [reserveWei, isGrad] = await Promise.all([
          curveContract.realEthReserve().catch(() => null),
          curveContract.isGraduated().catch(() => null)
        ]);

        let stateChanged = false;
        if (reserveWei !== null) {
          const freshRealEth = Number(ethers.formatEther(reserveWei));
          if (Math.abs(freshRealEth - (activeToken.realEth || 0)) > 0.000000001) {
            activeToken.realEth = freshRealEth;
            stateChanged = true;
          }
        }
        if (isGrad !== null && isGrad !== activeToken.graduated) {
          activeToken.graduated = Boolean(isGrad);
          stateChanged = true;
        }
        if (activeToken.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET && !activeToken.graduated) {
          activeToken.graduated = true;
          stateChanged = true;
        }

        if (stateChanged) {
          renderTerminal();
        }
      } catch (e) {}
    }

    drawChart();
  }, 3000);
}

function stopChartLiveTicker() {
  if (chartLiveTickerInterval) {
    clearInterval(chartLiveTickerInterval);
    chartLiveTickerInterval = null;
  }
}

window.setChartTimeframe = function(tf) {
  chartTimeframe = tf;
  ['1m', '5m', '1h', '1d', 'all'].forEach(t => {
    const btn = document.getElementById(`tfBtn_${t}`);
    if (btn) {
      if (t === tf) {
        btn.className = "px-2 py-0.5 rounded bg-[#00C805] text-black font-bold cursor-pointer transition shadow";
      } else {
        btn.className = "px-2 py-0.5 rounded bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition";
      }
    }
  });
  drawChart();
};

function generatePriceHistory(token, timeframe) {
  if (!token) return [];

  const now = Date.now();
  const currentUsdRate = (typeof ethUsdPrice === 'number' && ethUsdPrice > 0) ? ethUsdPrice : (AMM_PARAMS.ETH_PRICE_USD || 4200);

  // Current on-chain curve metrics
  const currentRealEth = Number(token.realEth || 0);
  const currentMath = getCurveMath(currentRealEth);
  const basePriceEth = (AMM_PARAMS.VIRTUAL_ETH * AMM_PARAMS.VIRTUAL_ETH) / currentMath.k;
  const basePriceUsd = basePriceEth * currentUsdRate;
  const currentPriceUsd = currentMath.currentPriceEth * currentUsdRate;

  // Retrieve actual trade events for this token
  const tokenTrades = getTradesForToken(token) || [];

  // Parse and sort trades chronologically (oldest first)
  const parsedTrades = tokenTrades
    .map(t => {
      let ts = t.timestamp;
      if (!ts) {
        ts = t.time === 'Just now' ? now : (now - 60000);
      } else if (typeof ts === 'string') {
        ts = new Date(ts).getTime();
      }
      return {
        ...t,
        ts: isNaN(ts) ? now : ts,
        eth: Number(t.eth || t.eth_amount || 0),
        tokens: Number(t.tokens || t.token_amount || 0),
        isBuy: (t.type === 'buy' || t.is_buy === true || t.is_buy === 1)
      };
    })
    .filter(t => t.ts && !isNaN(t.ts))
    .sort((a, b) => a.ts - b.ts);

  // Timeframe window setup
  let intervalMs = 60 * 1000;
  let defaultWindowMs = 30 * 60 * 1000; // 30 minutes
  let labelFormat = 'time';

  if (timeframe === '5m') {
    intervalMs = 5 * 60 * 1000;
    defaultWindowMs = 2 * 60 * 60 * 1000; // 2 hours
  } else if (timeframe === '1h') {
    intervalMs = 60 * 60 * 1000;
    defaultWindowMs = 24 * 60 * 60 * 1000; // 24 hours
  } else if (timeframe === '1d') {
    intervalMs = 24 * 60 * 60 * 1000;
    defaultWindowMs = 30 * 24 * 60 * 60 * 1000; // 30 days
    labelFormat = 'date';
  } else if (timeframe === 'all') {
    intervalMs = 15 * 60 * 1000;
    labelFormat = 'date';
  }

  // Token creation / earliest known trade time
  let birthTime = token.createdAtTimestamp;
  if (!birthTime && parsedTrades.length > 0) {
    birthTime = parsedTrades[0].ts - 60000;
  }
  if (!birthTime) {
    birthTime = now - 15 * 60 * 1000;
  }

  let startTime = now - defaultWindowMs;
  if (timeframe === 'all' || startTime < birthTime) {
    startTime = Math.min(birthTime, now - 5 * 60 * 1000);
  }

  const totalDuration = Math.max(intervalMs, now - startTime);
  const numPoints = Math.max(15, Math.min(60, Math.ceil(totalDuration / intervalMs) + 1));
  const stepMs = totalDuration / (numPoints - 1);

  // Build price milestones from actual trades
  let runningEth = 0;
  const milestones = [];

  // Initial milestone at start time
  milestones.push({
    time: Math.min(startTime, birthTime),
    price: basePriceUsd,
    trade: null
  });

  for (const tr of parsedTrades) {
    if (tr.isBuy) {
      runningEth += tr.eth;
    } else {
      runningEth = Math.max(0, runningEth - tr.eth);
    }
    const math = getCurveMath(runningEth);
    const pUsd = math.currentPriceEth * currentUsdRate;
    milestones.push({
      time: tr.ts,
      price: pUsd,
      trade: tr
    });
  }

  // Always append current live price at now
  milestones.push({
    time: now,
    price: currentPriceUsd,
    trade: null
  });

  milestones.sort((a, b) => a.time - b.time);

  // Generate continuous timeline points
  const points = [];

  for (let i = 0; i < numPoints; i++) {
    const t = (i === numPoints - 1) ? now : Math.round(startTime + i * stepMs);

    let activeMilestone = milestones[0];
    for (let m = 0; m < milestones.length; m++) {
      if (milestones[m].time <= t) {
        activeMilestone = milestones[m];
      } else {
        break;
      }
    }

    let p = activeMilestone.price;
    if (i === numPoints - 1) {
      p = currentPriceUsd;
    }

    const mcap = p * AMM_PARAMS.TOKENS_FOR_CURVE;
    const dateObj = new Date(t);

    let timeStr = "";
    if (labelFormat === 'date' || (now - startTime > 36 * 3600 * 1000)) {
      timeStr = `${dateObj.getMonth() + 1}/${dateObj.getDate()} ${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`;
    } else {
      timeStr = `${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`;
    }

    const fullTimeStr = dateObj.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) +
      ' ' + dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    points.push({
      time: t,
      timeStr,
      fullTimeStr,
      price: p,
      mcap,
      trade: (i === numPoints - 1) ? null : activeMilestone.trade,
      isLive: (i === numPoints - 1)
    });
  }

  return points;
}

function drawChart(hoverIndex = null) {
  const canvas = document.getElementById("priceChartCanvas");
  if (!canvas) return;

  const parent = canvas.parentElement;
  if (!parent) return;

  const width = parent.clientWidth;
  const height = parent.clientHeight || 260;
  if (width <= 0 || height <= 0) return;

  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  const ctx = canvas.getContext("2d");
  if (ctx.resetTransform) {
    ctx.resetTransform();
  } else {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  const currentToken = activeToken || tokens[0];
  if (!currentToken) return;

  const points = generatePriceHistory(currentToken, chartTimeframe);
  if (!points || points.length === 0) return;

  const prices = points.map(p => p.price);
  let minVal = Math.min(...prices);
  let maxVal = Math.max(...prices);
  if (minVal === maxVal) {
    minVal *= 0.95;
    maxVal *= 1.05;
  }
  const paddingY = (maxVal - minVal) * 0.12;
  minVal -= paddingY;
  maxVal += paddingY;

  // Update Mini-Bar metrics
  const headerElem = document.getElementById("chartTokenHeader");
  if (headerElem) headerElem.innerText = `$${currentToken.ticker} Price Chart`;

  const highElem = document.getElementById("chartHighPrice");
  if (highElem) highElem.innerText = `$${formatPriceString(maxVal * 1.015)}`;

  const lowElem = document.getElementById("chartLowPrice");
  if (lowElem) lowElem.innerText = `$${formatPriceString(Math.max(0.00000001, minVal * 0.985))}`;

  const volElem = document.getElementById("chartVolumeDisplay");
  if (volElem) {
    const tokenTrades = getTradesForToken(currentToken);
    const calculatedVol = tokenTrades.reduce((sum, t) => sum + (Number(t.eth || 0) * AMM_PARAMS.ETH_PRICE_USD), 0);
    const displayVol = currentToken.volume24hUsd || calculatedVol || 18500;
    volElem.innerText = `$${Math.round(displayVol).toLocaleString()}`;
  }

  updateChartLiveBadge();

  const paddingLeft = 10;
  const paddingRight = 68;
  const paddingTop = 16;
  const paddingBottom = 22;

  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;

  const getX = (index) => paddingLeft + (index / (points.length - 1)) * plotWidth;
  const getY = (val) => paddingTop + plotHeight - ((val - minVal) / (maxVal - minVal)) * plotHeight;

  const mappedPoints = points.map((p, idx) => ({
    ...p,
    x: getX(idx),
    y: getY(p.price)
  }));

  currentChartData = {
    points: mappedPoints,
    minVal,
    maxVal,
    width,
    height,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingBottom,
    plotWidth,
    plotHeight
  };

  // 1. Horizontal Grid Lines & Price Labels
  const numGridLines = 4;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.font = "10px monospace";

  for (let i = 0; i <= numGridLines; i++) {
    const yRatio = i / numGridLines;
    const yPos = paddingTop + yRatio * plotHeight;
    const priceVal = maxVal - yRatio * (maxVal - minVal);

    ctx.beginPath();
    ctx.strokeStyle = "rgba(36, 46, 66, 0.7)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.moveTo(paddingLeft, yPos);
    ctx.lineTo(width - paddingRight, yPos);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(156, 163, 175, 0.85)";
    ctx.fillText("$" + formatPriceString(priceVal), width - 6, yPos);
  }

  // 2. Vertical Grid Lines & Time Labels
  const numTimeLabels = Math.min(5, points.length);
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let i = 0; i < numTimeLabels; i++) {
    const ptIdx = Math.round(i * (points.length - 1) / (numTimeLabels - 1));
    const pt = mappedPoints[ptIdx];
    if (!pt) continue;

    ctx.beginPath();
    ctx.strokeStyle = "rgba(36, 46, 66, 0.35)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 4]);
    ctx.moveTo(pt.x, paddingTop);
    ctx.lineTo(pt.x, paddingTop + plotHeight);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(107, 114, 128, 0.9)";
    ctx.fillText(pt.timeStr, pt.x, height - paddingBottom + 5);
  }

  // 3. Gradient Fill
  const gradient = ctx.createLinearGradient(0, paddingTop, 0, paddingTop + plotHeight);
  gradient.addColorStop(0, "rgba(0, 200, 5, 0.28)");
  gradient.addColorStop(0.7, "rgba(0, 200, 5, 0.08)");
  gradient.addColorStop(1, "rgba(0, 200, 5, 0.0)");

  ctx.beginPath();
  ctx.moveTo(mappedPoints[0].x, mappedPoints[0].y);
  for (let i = 1; i < mappedPoints.length; i++) {
    const prev = mappedPoints[i - 1];
    const curr = mappedPoints[i];
    const cpX = (prev.x + curr.x) / 2;
    ctx.bezierCurveTo(cpX, prev.y, cpX, curr.y, curr.x, curr.y);
  }
  ctx.lineTo(mappedPoints[mappedPoints.length - 1].x, paddingTop + plotHeight);
  ctx.lineTo(mappedPoints[0].x, paddingTop + plotHeight);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  // 4. Glowing Stroke
  ctx.save();
  ctx.shadowColor = "rgba(0, 200, 5, 0.65)";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(mappedPoints[0].x, mappedPoints[0].y);
  for (let i = 1; i < mappedPoints.length; i++) {
    const prev = mappedPoints[i - 1];
    const curr = mappedPoints[i];
    const cpX = (prev.x + curr.x) / 2;
    ctx.bezierCurveTo(cpX, prev.y, cpX, curr.y, curr.x, curr.y);
  }
  ctx.strokeStyle = "#00C805";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // 5. Point Beacon or Hover Indicator
  if (hoverIndex === null) {
    const lastPt = mappedPoints[mappedPoints.length - 1];
    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 200, 5, 0.25)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#00C805";
    ctx.lineWidth = 2;
    ctx.stroke();
  } else {
    const hoverPt = mappedPoints[hoverIndex];
    if (hoverPt) {
      // Crosshair lines
      ctx.beginPath();
      ctx.strokeStyle = "rgba(0, 200, 5, 0.4)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.moveTo(hoverPt.x, paddingTop);
      ctx.lineTo(hoverPt.x, paddingTop + plotHeight);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(paddingLeft, hoverPt.y);
      ctx.lineTo(width - paddingRight, hoverPt.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Point circle
      ctx.beginPath();
      ctx.arc(hoverPt.x, hoverPt.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 200, 5, 0.3)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(hoverPt.x, hoverPt.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#00C805";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Right axis price pill
      ctx.fillStyle = "#00C805";
      const pillW = 64;
      const pillH = 16;
      ctx.fillRect(width - paddingRight + 2, hoverPt.y - pillH / 2, pillW, pillH);
      ctx.fillStyle = "#000000";
      ctx.font = "bold 9px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("$" + formatPriceString(hoverPt.price), width - paddingRight + 2 + pillW / 2, hoverPt.y);
    }
  }

  setupChartHoverListeners();
}

function setupChartHoverListeners() {
  const canvas = document.getElementById("priceChartCanvas");
  const tooltip = document.getElementById("chartTooltip");
  const tooltipPrice = document.getElementById("chartTooltipPrice");
  const tooltipTime = document.getElementById("chartTooltipTime");

  if (!canvas || !tooltip || isChartHoverListenerAttached) return;
  isChartHoverListenerAttached = true;

  const handleMove = (clientX, clientY) => {
    if (!currentChartData.points || currentChartData.points.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = clientX - rect.left;

    let closestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < currentChartData.points.length; i++) {
      const dist = Math.abs(currentChartData.points[i].x - mouseX);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = i;
      }
    }

    const pt = currentChartData.points[closestIdx];
    drawChart(closestIdx);

    if (tooltipPrice) {
      const tradeTag = pt.trade ? (
        pt.trade.isBuy
          ? `<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[9px]">🟢 BUY ${pt.trade.eth.toFixed(4)} ETH</span>`
          : `<span class="px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 font-bold text-[9px]">🔴 SELL ${pt.trade.eth.toFixed(4)} ETH</span>`
      ) : (pt.isLive ? `<span class="px-1.5 py-0.5 rounded bg-[#00C805]/20 text-[#00C805] font-bold text-[9px]">⚡ Live Market</span>` : '');

      tooltipPrice.innerHTML = `
        <div class="flex items-center justify-between gap-1 mb-0.5">
          <span class="text-[#00C805] font-bold text-xs">$${formatPriceString(pt.price)}</span>
          ${tradeTag}
        </div>
        <div class="text-[10px] text-gray-400 font-mono">MCap: $${Math.round(pt.mcap).toLocaleString()}</div>
      `;
    }
    if (tooltipTime) {
      tooltipTime.innerText = pt.fullTimeStr || pt.timeStr;
    }

    const tooltipWidth = 160;
    let tipLeft = pt.x + 12;
    if (tipLeft + tooltipWidth > canvas.parentElement.clientWidth) {
      tipLeft = pt.x - tooltipWidth - 12;
    }
    let tipTop = Math.max(10, pt.y - 45);

    tooltip.style.left = `${tipLeft}px`;
    tooltip.style.top = `${tipTop}px`;
    tooltip.classList.remove("hidden");
  };

  const handleLeave = () => {
    tooltip.classList.add("hidden");
    drawChart(null);
  };

  canvas.addEventListener("mousemove", (e) => handleMove(e.clientX, e.clientY));
  canvas.addEventListener("mouseleave", handleLeave);
  canvas.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });
  canvas.addEventListener("touchend", handleLeave);
}

// --- Swap Interaction Logic ---
let swapMode = "buy";

function setSwapMode(mode) {
  swapMode = mode;
  const buyTab = document.getElementById("swapTabBuy");
  const sellTab = document.getElementById("swapTabSell");
  const actionBtn = document.getElementById("executeSwapBtn");
  const inputLabel = document.getElementById("swapInputLabel");
  const outputLabel = document.getElementById("swapOutputLabel");
  const inputBadge = document.getElementById("swapInputCurrencyBadge");
  const outputBadge = document.getElementById("swapOutputCurrencyBadge");
  const availableBal = document.getElementById("swapAvailableBalance");
  const presetsContainer = document.getElementById("swapPresetsContainer");
  const inputAmountElem = document.getElementById("swapInputAmount");

  const ticker = activeToken ? activeToken.ticker : "TOKEN";
  const sym = getNativeSymbol();

  if (mode === "buy") {
    if (buyTab) buyTab.className = "flex-1 py-2 text-xs font-extrabold rounded-lg bg-[#00C805] text-black shadow-md shadow-[#00C805]/20 cursor-pointer transition";
    if (sellTab) sellTab.className = "flex-1 py-2 text-xs font-bold rounded-lg text-gray-400 hover:text-white cursor-pointer transition";
    if (actionBtn) {
      actionBtn.className = "w-full py-3.5 rounded-xl bg-[#00C805] hover:bg-[#00E506] text-black font-extrabold text-sm shadow-lg shadow-[#00C805]/25 transition active:scale-[0.98] cursor-pointer";
      actionBtn.innerText = `Instant Buy ($${ticker}) with ${sym}`;
    }
    if (inputLabel) inputLabel.innerText = `You Pay (${sym})`;
    if (outputLabel) outputLabel.innerText = `You Receive ($${ticker})`;
    if (inputBadge) {
      inputBadge.innerText = sym;
      inputBadge.className = "text-xs font-bold font-mono px-2.5 py-1 bg-[#121722] rounded-lg text-white shrink-0 border border-[#1E2638]";
    }
    if (outputBadge) {
      outputBadge.innerText = `$${ticker}`;
      outputBadge.className = "text-xs font-bold font-mono px-2.5 py-1 bg-[#00C805]/20 text-[#00C805] rounded-lg shrink-0 border border-[#00C805]/30";
    }
    if (inputAmountElem) inputAmountElem.placeholder = "0.0";
    if (availableBal) {
      availableBal.innerText = `Bal: ${userWallet.connected ? userWallet.balanceEth.toFixed(4) : '0.00'} ${sym}`;
    }
    if (presetsContainer) {
      presetsContainer.innerHTML = `
        <button type="button" onclick="setPresetAmount(0.01)" class="flex-1 py-1 rounded-lg bg-[#0E131E] hover:bg-[#161D2B] text-gray-300 hover:text-white border border-[#1E2638] cursor-pointer transition font-mono-num font-semibold">0.01 ${sym}</button>
        <button type="button" onclick="setPresetAmount(0.05)" class="flex-1 py-1 rounded-lg bg-[#0E131E] hover:bg-[#161D2B] text-gray-300 hover:text-white border border-[#1E2638] cursor-pointer transition font-mono-num font-semibold">0.05 ${sym}</button>
        <button type="button" onclick="setPresetAmount(0.1)" class="flex-1 py-1 rounded-lg bg-[#0E131E] hover:bg-[#161D2B] text-gray-300 hover:text-white border border-[#1E2638] cursor-pointer transition font-mono-num font-semibold">0.10 ${sym}</button>
        <button type="button" onclick="setPresetAmount(0.5)" class="flex-1 py-1 rounded-lg bg-[#0E131E] hover:bg-[#161D2B] text-gray-300 hover:text-white border border-[#1E2638] cursor-pointer transition font-mono-num font-semibold">0.50 ${sym}</button>
      `;
    }
  } else {
    // SELL MODE: User sells Tokens, receives native gas token!
    if (sellTab) sellTab.className = "flex-1 py-2 text-xs font-extrabold rounded-lg bg-[#FF3B57] text-white shadow-md shadow-[#FF3B57]/20 cursor-pointer transition";
    if (buyTab) buyTab.className = "flex-1 py-2 text-xs font-bold rounded-lg text-gray-400 hover:text-white cursor-pointer transition";
    if (actionBtn) {
      actionBtn.className = "w-full py-3.5 rounded-xl bg-[#FF3B57] hover:bg-[#E02844] text-white font-extrabold text-sm shadow-lg shadow-[#FF3B57]/25 transition active:scale-[0.98] cursor-pointer";
      actionBtn.innerText = `Instant Sell ($${ticker}) for ${sym}`;
    }
    if (inputLabel) inputLabel.innerText = `You Sell ($${ticker})`;
    if (outputLabel) outputLabel.innerText = `You Receive (${sym})`;
    if (inputBadge) {
      inputBadge.innerText = `$${ticker}`;
      inputBadge.className = "text-xs font-bold font-mono px-2.5 py-1 bg-red-500/20 text-red-300 rounded-lg shrink-0 border border-red-500/30";
    }
    if (outputBadge) {
      outputBadge.innerText = sym;
      outputBadge.className = "text-xs font-bold font-mono px-2.5 py-1 bg-[#121722] rounded-lg text-white shrink-0 border border-[#1E2638]";
    }
    if (inputAmountElem) inputAmountElem.placeholder = "0";
    const holding = activeToken ? (userWallet.holdings[activeToken.id] || 0) : 0;
    if (availableBal) {
      availableBal.innerText = `Bal: ${userWallet.connected ? holding.toLocaleString() : '0'} $${ticker}`;
    }
    if (presetsContainer) {
      presetsContainer.innerHTML = `
        <button type="button" onclick="setPresetPercent(25)" class="flex-1 py-1 rounded-lg bg-[#0E131E] hover:bg-[#161D2B] text-gray-300 hover:text-white border border-[#1E2638] cursor-pointer transition font-mono-num font-semibold">25%</button>
        <button type="button" onclick="setPresetPercent(50)" class="flex-1 py-1 rounded-lg bg-[#0E131E] hover:bg-[#161D2B] text-gray-300 hover:text-white border border-[#1E2638] cursor-pointer transition font-mono-num font-semibold">50%</button>
        <button type="button" onclick="setPresetPercent(75)" class="flex-1 py-1 rounded-lg bg-[#0E131E] hover:bg-[#161D2B] text-gray-300 hover:text-white border border-[#1E2638] cursor-pointer transition font-mono-num font-semibold">75%</button>
        <button type="button" onclick="setPresetPercent(100)" class="flex-1 py-1 rounded-lg bg-[#0E131E] hover:bg-[#161D2B] text-[#FF3B57] hover:text-white border border-[#1E2638] font-bold cursor-pointer transition font-mono-num">100%</button>
      `;
    }
  }

  const isGraduated = activeToken && (activeToken.graduated || activeToken.isGraduated || activeToken.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET);
  if (isGraduated && actionBtn) {
    actionBtn.className = "w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-pink-500/20 transition active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2";
    actionBtn.innerHTML = `<span>🦄</span> <span>Graduated to Uniswap v4 — Trade on Bitget</span> <span class="text-xs">↗</span>`;
  }

  updateSwapEstimate();
}

async function updateSwapEstimate() {
  const input = parseFloat(document.getElementById("swapInputAmount")?.value) || 0;
  const outputElem = document.getElementById("swapOutputAmount");
  const feeElem = document.getElementById("swapFeeDisplay");
  const taxBreakdownElem = document.getElementById("swapTaxBreakdown");

  const creatorTax = (activeToken && typeof activeToken.creatorTax === 'number') ? activeToken.creatorTax : 0;
  const holderTax = (activeToken && typeof activeToken.holderTax === 'number') ? activeToken.holderTax : 0;
  const totalTaxPct = 1.0 + creatorTax + holderTax;

  if (taxBreakdownElem) {
    taxBreakdownElem.innerText = `1% Protocol | ${creatorTax}% Dev | ${holderTax}% Holders`;
  }

  const sym = getNativeSymbol();
  if (swapMode === "buy") {
    // BUYING: Input is native gas token, Output is Tokens
    if (input <= 0) {
      if (outputElem) outputElem.value = "0";
      if (feeElem) feeElem.innerText = `0.000 ${sym} (${totalTaxPct.toFixed(1)}%)`;
      return;
    }
    const { tokensOut, totalFees } = calculateTokensOut(input, activeToken ? activeToken.realEth : 0, activeToken);
    if (outputElem) outputElem.value = Math.floor(tokensOut).toLocaleString();
    if (feeElem) feeElem.innerText = `${totalFees.toFixed(4)} ${sym} (${totalTaxPct.toFixed(1)}%)`;

    // Query on-chain curve quote if available
    if (activeToken && activeToken.curveAddress && activeToken.curveAddress.startsWith('0x') && rpcProvider) {
      try {
        const curveContract = new ethers.Contract(activeToken.curveAddress, BONDING_CURVE_ABI, rpcProvider);
        const ethWei = ethers.parseEther(input.toString());
        const res = await curveContract.getTokensOutForEth(ethWei);
        const tokensOnChain = parseFloat(ethers.formatEther(res[0]));
        const currentInput = parseFloat(document.getElementById("swapInputAmount")?.value) || 0;
        if (Math.abs(currentInput - input) < 0.00000001 && tokensOnChain > 0) {
          if (outputElem) outputElem.value = Math.floor(tokensOnChain).toLocaleString();
        }
      } catch (e) {}
    }
  } else {
    // SELLING: Input is Tokens, Output is native gas token
    if (input <= 0) {
      if (outputElem) outputElem.value = "0.0000";
      if (feeElem) feeElem.innerText = `0.000 ${sym} (${totalTaxPct.toFixed(1)}%)`;
      return;
    }
    const { netEthOut, totalFees } = calculateEthOut(input, activeToken ? activeToken.realEth : 0, activeToken);
    if (outputElem) outputElem.value = netEthOut.toFixed(6);
    if (feeElem) feeElem.innerText = `${totalFees.toFixed(6)} ${sym} (${totalTaxPct.toFixed(1)}%)`;

    // Query on-chain curve quote if available
    if (activeToken && activeToken.curveAddress && activeToken.curveAddress.startsWith('0x') && rpcProvider) {
      try {
        const curveContract = new ethers.Contract(activeToken.curveAddress, BONDING_CURVE_ABI, rpcProvider);
        const tokensWei = ethers.parseEther(Math.floor(input).toString());
        const res = await curveContract.getEthOutForTokens(tokensWei);
        const netEthOnChain = parseFloat(ethers.formatEther(res[0]));
        const currentInput = parseFloat(document.getElementById("swapInputAmount")?.value) || 0;
        if (Math.abs(currentInput - input) < 0.00000001 && netEthOnChain > 0) {
          if (outputElem) outputElem.value = netEthOnChain.toFixed(6);
        }
      } catch (e) {}
    }
  }
}

async function executeSwap() {
  if (!userWallet.connected || !browserSigner) {
    alert("Please connect your Web3 wallet first to trade on Robinhood Chain Mainnet!");
    await connectWallet();
    if (!userWallet.connected || !browserSigner) return;
  }

  const inputAmount = parseFloat(document.getElementById("swapInputAmount")?.value) || 0;
  if (inputAmount <= 0) {
    alert("Please enter a valid amount!");
    return;
  }

  // Check if token has an on-chain curve contract
  if (!activeToken.curveAddress || !activeToken.curveAddress.startsWith("0x")) {
    alert(`Token $${activeToken.ticker} is a demo/showcase token.\n\nTo trade live on Robinhood Chain Mainnet, launch your own coin using 'Deploy Coin'!`);
    return;
  }

  // Check if token has graduated to Uniswap v4 (2.0 ETH target reached)
  const isGraduated = activeToken && (activeToken.graduated || activeToken.isGraduated || activeToken.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET);
  if (isGraduated) {
    if (activeToken.address && activeToken.address.startsWith("0x")) {
      const bitgetUrl = getBitgetSwapUrl(activeToken.address);
      alert(`🎉 $${activeToken.ticker} has hit the 2.0 ${getNativeSymbol()} bonding curve target and graduated to Uniswap v4!\n\nAll trading now takes place directly on Uniswap v4 / Bitget Swap.`);
      window.open(bitgetUrl, "_blank");
      return;
    }
  }

  const actionBtn = document.getElementById("executeSwapBtn");
  const originalBtnText = actionBtn ? actionBtn.innerText : "Swap";

  try {
    if (actionBtn) {
      actionBtn.disabled = true;
      actionBtn.innerText = "Confirm in MetaMask...";
    }

    const isHookCurve = (activeToken.curveAddress && activeToken.curveAddress.toLowerCase() === V4_HOOK_CONTRACT_ADDRESS.toLowerCase()) || activeToken.isHook;
    const curveContract = isHookCurve
      ? new ethers.Contract(V4_HOOK_CONTRACT_ADDRESS, V4_HOOK_ABI, browserSigner)
      : new ethers.Contract(activeToken.curveAddress, BONDING_CURVE_ABI, browserSigner);

    if (swapMode === "buy") {
      if (inputAmount > userWallet.balanceEth) {
        alert(`Insufficient ${getNativeSymbol()} balance in your wallet!\nYour balance: ${userWallet.balanceEth.toFixed(4)} ${getNativeSymbol()}\nAttempted buy: ${inputAmount} ${getNativeSymbol()}`);
        return;
      }

      const ethWei = ethers.parseEther(inputAmount.toString());
      if (actionBtn) actionBtn.innerText = "Broadcasting Buy Tx...";
      let tx;
      if (isHookCurve) {
        const poolKey = {
          currency0: '0x0000000000000000000000000000000000000000',
          currency1: activeToken.address,
          fee: 3000,
          tickSpacing: 60,
          hooks: V4_HOOK_CONTRACT_ADDRESS
        };
        tx = await curveContract.buyTokens(poolKey, 0n, { value: ethWei });
      } else {
        tx = await curveContract.buyTokens(0n, { value: ethWei });
      }

      if (actionBtn) actionBtn.innerText = "Waiting for Confirmation...";
      const receipt = await tx.wait();

      const tokenContract = new ethers.Contract(activeToken.address, ERC20_ABI, browserProvider);

      // Parse exact on-chain tokens received from receipt
      let exactTokensReceived = 0;
      if (receipt && receipt.logs) {
        for (const log of receipt.logs) {
          try {
            const parsedErc20 = tokenContract.interface.parseLog(log);
            if (parsedErc20 && parsedErc20.name === 'Transfer') {
              if (parsedErc20.args.to.toLowerCase() === userWallet.address.toLowerCase()) {
                exactTokensReceived = parseFloat(ethers.formatEther(parsedErc20.args.value));
                break;
              }
            }
          } catch (e) {}
          try {
            const parsedCurve = curveContract.interface.parseLog(log);
            if (parsedCurve && parsedCurve.name === 'TokensPurchased') {
              exactTokensReceived = parseFloat(ethers.formatEther(parsedCurve.args.tokensReceived));
              break;
            } else if (parsedCurve && parsedCurve.name === 'CurveSwapExecuted') {
              exactTokensReceived = parseFloat(ethers.formatEther(parsedCurve.args.tokenAmount));
              break;
            }
          } catch (e) {}
        }
      }

      if (!exactTokensReceived || exactTokensReceived <= 0) {
        const math = calculateTokensOut(inputAmount, activeToken ? activeToken.realEth : 0, activeToken);
        exactTokensReceived = math.tokensOut;
      }

      // Update wallet token balance immediately
      try {
        const updatedBal = await tokenContract.balanceOf(userWallet.address);
        userWallet.holdings[activeToken.id] = parseFloat(ethers.formatEther(updatedBal));
        userWallet.holdings[activeToken.address] = userWallet.holdings[activeToken.id];
        const userBalElem = document.getElementById("userTokenBalance");
        if (userBalElem) {
          userBalElem.innerText = `${userWallet.holdings[activeToken.id].toLocaleString()} $${activeToken.ticker}`;
        }
      } catch (e) {}

      // Update wallet ETH balance immediately
      try {
        const freshEth = await browserProvider.getBalance(userWallet.address);
        userWallet.balanceEth = parseFloat(ethers.formatEther(freshEth));
        const availBalElem = document.getElementById("swapAvailableBalance");
        if (availBalElem) {
          availBalElem.innerText = `Bal: ${userWallet.balanceEth.toFixed(4)} ${getNativeSymbol()}`;
        }
      } catch (e) {}

      const tradeTs = Date.now();
      const buyTrade = {
        type: "buy",
        user: userWallet.address.slice(0, 6) + "..." + userWallet.address.slice(-4),
        rawTrader: userWallet.address,
        eth: inputAmount,
        tokens: exactTokensReceived,
        timestamp: tradeTs,
        time: "Just now",
        txHash: receipt.hash
      };
      recordTrade(activeToken, buyTrade);

      // Re-query curve on-chain reserve immediately
      try {
        if (isHookCurve) {
          const poolKey = {
            currency0: '0x0000000000000000000000000000000000000000',
            currency1: activeToken.address,
            fee: 3000,
            tickSpacing: 60,
            hooks: V4_HOOK_CONTRACT_ADDRESS
          };
          const poolId = ethers.keccak256(
            ethers.AbiCoder.defaultAbiCoder().encode(
              ["tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks)"],
              [poolKey]
            )
          );
          const curveData = await curveContract.curves(poolId);
          activeToken.realEth = Number(ethers.formatEther(curveData.realEthReserve));
          if (curveData.isGraduated || activeToken.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET) {
            activeToken.graduated = true;
          }
        } else {
          const freshReserveWei = await curveContract.realEthReserve();
          activeToken.realEth = Number(ethers.formatEther(freshReserveWei));
          const freshIsGrad = await curveContract.isGraduated().catch(() => false);
          if (freshIsGrad || activeToken.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET) {
            activeToken.graduated = true;
          }
        }
      } catch (e) {
        activeToken.realEth = (Number(activeToken.realEth) || 0) + inputAmount;
      }

      // Persist to trades.php and Node backend
      const buyPayload = {
        token: activeToken.id || activeToken.address,
        trader: userWallet.address,
        isBuy: true,
        ethAmount: inputAmount,
        tokenAmount: buyTrade.tokens,
        txHash: receipt.hash,
        timestamp: new Date(tradeTs).toISOString()
      };
      try {
        fetch('/trades.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buyPayload)
        }).catch(() => {});
      } catch (e) {}
      if (isBackendConnected) {
        try {
          fetch(`${BACKEND_API_URL}/tokens/${activeToken.id}/trades`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(buyPayload)
          }).catch(() => {});
        } catch (e) {}
      }

      renderTerminal();
      renderTokenGrid();
      renderKothBanner();
      drawChart();

      alert(`✅ Instant Buy Confirmed on ${getActiveChain().chainName}!\n\nTx Hash: ${receipt.hash}\nExplorer: ${getExplorerUrl('tx', receipt.hash)}`);
    } else {
      // Selling tokens
      const tokenContract = new ethers.Contract(activeToken.address, ERC20_ABI, browserSigner);
      let onChainBal = 0n;
      try {
        onChainBal = await tokenContract.balanceOf(userWallet.address);
      } catch (balErr) {
        console.warn("Could not query balance:", balErr);
      }
      const onChainTokens = parseFloat(ethers.formatEther(onChainBal));
      userWallet.holdings[activeToken.id] = onChainTokens;
      userWallet.holdings[activeToken.address] = onChainTokens;

      if (onChainBal === 0n || onChainTokens <= 0) {
        alert(`You do not have any $${activeToken.ticker} tokens in your connected wallet.`);
        return;
      }

      if (inputAmount > onChainTokens && (inputAmount - onChainTokens) > 0.0001) {
        alert(`Insufficient $${activeToken.ticker} balance in your wallet!\nYour balance: ${onChainTokens.toLocaleString()} $${activeToken.ticker}\nAttempted sell: ${inputAmount.toLocaleString()} $${activeToken.ticker}`);
        return;
      }

      let tokensWei;
      if (inputAmount >= onChainTokens * 0.999 || inputAmount >= (userTokenBal || 0) * 0.999) {
        // Full sell: sell entire on-chain balance to prevent rounding dust
        tokensWei = onChainBal;
      } else {
        try {
          tokensWei = ethers.parseEther(inputAmount.toFixed(18).replace(/\.?0+$/, ""));
        } catch (e) {
          tokensWei = ethers.parseEther(inputAmount.toString());
        }
      }

      if (tokensWei === 0n || tokensWei > onChainBal) {
        tokensWei = onChainBal;
      }

      // Cap sellable amount against curve token reserve to prevent "Cannot sell more than bought" revert
      if (!isHookCurve) {
        try {
          const curveReserve = await curveContract.tokenReserve();
          const maxSellable = (800000000n * 10n**18n) - curveReserve;
          if (tokensWei > maxSellable && maxSellable > 0n) {
            tokensWei = maxSellable;
          }
        } catch (e) {}
      }

      const spenderAddress = isHookCurve ? V4_HOOK_CONTRACT_ADDRESS : activeToken.curveAddress;
      if (actionBtn) actionBtn.innerText = "Checking Token Approval...";
      const allowance = await tokenContract.allowance(userWallet.address, spenderAddress);

      if (allowance < tokensWei) {
        if (actionBtn) actionBtn.innerText = "Approve in Wallet (Bitget / MetaMask)...";
        const approveTx = await tokenContract.approve(spenderAddress, ethers.MaxUint256);
        await approveTx.wait();
      }

      if (actionBtn) actionBtn.innerText = "Broadcasting Sell Tx...";
      let tx;
      if (isHookCurve) {
        const poolKey = {
          currency0: '0x0000000000000000000000000000000000000000',
          currency1: activeToken.address,
          fee: 3000,
          tickSpacing: 60,
          hooks: V4_HOOK_CONTRACT_ADDRESS
        };
        tx = await curveContract.sellTokens(poolKey, tokensWei, 0n);
      } else {
        tx = await curveContract.sellTokens(tokensWei, 0n);
      }

      if (actionBtn) actionBtn.innerText = "Waiting for Confirmation...";
      const receipt = await tx.wait();

      // Parse exact on-chain ETH returned from receipt
      let exactEthReturned = 0;
      if (receipt && receipt.logs) {
        for (const log of receipt.logs) {
          try {
            const parsedCurve = curveContract.interface.parseLog(log);
            if (parsedCurve && parsedCurve.name === 'TokensSold') {
              exactEthReturned = parseFloat(ethers.formatEther(parsedCurve.args.ethReturned));
              break;
            } else if (parsedCurve && parsedCurve.name === 'CurveSwapExecuted') {
              exactEthReturned = parseFloat(ethers.formatEther(parsedCurve.args.ethAmount));
              break;
            }
          } catch (e) {}
        }
      }

      if (!exactEthReturned || exactEthReturned <= 0) {
        const math = calculateEthOut(inputAmount, activeToken ? activeToken.realEth : 0, activeToken);
        exactEthReturned = math.netEthOut;
      }

      // Update wallet token balance immediately
      try {
        const updatedBal = await tokenContract.balanceOf(userWallet.address);
        userWallet.holdings[activeToken.id] = parseFloat(ethers.formatEther(updatedBal));
        userWallet.holdings[activeToken.address] = userWallet.holdings[activeToken.id];
        const userBalElem = document.getElementById("userTokenBalance");
        if (userBalElem) {
          userBalElem.innerText = `${userWallet.holdings[activeToken.id].toLocaleString()} $${activeToken.ticker}`;
        }
      } catch (e) {}

      // Update wallet ETH balance immediately
      try {
        const freshEth = await browserProvider.getBalance(userWallet.address);
        userWallet.balanceEth = parseFloat(ethers.formatEther(freshEth));
        const availBalElem = document.getElementById("swapAvailableBalance");
        if (availBalElem) {
          availBalElem.innerText = `Bal: ${userWallet.holdings[activeToken.id].toLocaleString()} $${activeToken.ticker}`;
        }
      } catch (e) {}

      const tradeTs = Date.now();
      const sellTrade = {
        type: "sell",
        user: userWallet.address.slice(0, 6) + "..." + userWallet.address.slice(-4),
        rawTrader: userWallet.address,
        eth: exactEthReturned,
        tokens: Math.floor(inputAmount),
        timestamp: tradeTs,
        time: "Just now",
        txHash: receipt.hash
      };
      recordTrade(activeToken, sellTrade);

      // Re-query curve on-chain reserve immediately
      try {
        if (isHookCurve) {
          const poolKey = {
            currency0: '0x0000000000000000000000000000000000000000',
            currency1: activeToken.address,
            fee: 3000,
            tickSpacing: 60,
            hooks: V4_HOOK_CONTRACT_ADDRESS
          };
          const poolId = ethers.keccak256(
            ethers.AbiCoder.defaultAbiCoder().encode(
              ["tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks)"],
              [poolKey]
            )
          );
          const curveData = await curveContract.curves(poolId);
          activeToken.realEth = Number(ethers.formatEther(curveData.realEthReserve));
          if (curveData.isGraduated || activeToken.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET) {
            activeToken.graduated = true;
          }
        } else {
          const freshReserveWei = await curveContract.realEthReserve();
          activeToken.realEth = Number(ethers.formatEther(freshReserveWei));
          const freshIsGrad = await curveContract.isGraduated().catch(() => false);
          if (freshIsGrad || activeToken.realEth >= AMM_PARAMS.GRADUATION_ETH_TARGET) {
            activeToken.graduated = true;
          }
        }
      } catch (e) {
        activeToken.realEth = Math.max(0, (Number(activeToken.realEth) || 0) - sellTrade.eth);
      }

      // Persist to trades.php and Node backend
      const sellPayload = {
        token: activeToken.id || activeToken.address,
        trader: userWallet.address,
        isBuy: false,
        ethAmount: sellTrade.eth,
        tokenAmount: sellTrade.tokens,
        txHash: receipt.hash,
        timestamp: new Date(tradeTs).toISOString()
      };
      try {
        fetch('/trades.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sellPayload)
        }).catch(() => {});
      } catch (e) {}
      if (isBackendConnected) {
        try {
          fetch(`${BACKEND_API_URL}/tokens/${activeToken.id}/trades`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(sellPayload)
          }).catch(() => {});
        } catch (e) {}
      }

      renderTerminal();
      renderTokenGrid();
      renderKothBanner();
      drawChart();

      alert(`✅ Instant Sell Confirmed on ${getActiveChain().chainName}!\n\nTx Hash: ${receipt.hash}\nExplorer: ${getExplorerUrl('tx', receipt.hash)}`);
    }

    await refreshUserWalletData();
    document.getElementById("swapInputAmount").value = "";
    updateSwapEstimate();

  } catch (err) {
    console.error("Swap error:", err);
    alert("Swap transaction failed or rejected: " + (err.reason || err.message || err));
  } finally {
    if (actionBtn) {
      actionBtn.disabled = false;
      actionBtn.innerText = originalBtnText;
    }
  }
}

// --- Logo File Upload Handling ---
function setupLogoUploadListeners() {
  const fileInput = document.getElementById("newTokenLogoFile");
  const dropzone = document.getElementById("logoUploadDropzone");
  const previewContainer = document.getElementById("logoPreviewContainer");
  const previewImg = document.getElementById("logoPreviewImg");
  const fileNameText = document.getElementById("logoFileName");

  if (!fileInput || !dropzone) return;

  // If dropzone is NOT a native <label>, attach click listener; if it IS a <label for="newTokenLogoFile">, clicking naturally triggers fileInput
  if (dropzone.tagName.toLowerCase() !== "label") {
    dropzone.addEventListener("click", () => fileInput.click());
  }

  // Prevent default window drag/drop behavior so dropping an image outside doesn't navigate away
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    window.addEventListener(eventName, (e) => {
      if (e.target !== fileInput && e.dataTransfer && e.dataTransfer.types && Array.from(e.dataTransfer.types).includes("Files")) {
        e.preventDefault();
      }
    }, false);
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add("border-[#00C805]", "bg-[#00C805]/5");
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove("border-[#00C805]", "bg-[#00C805]/5");
    }, false);
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processLogoFile(files[0]);
    }
  });

  fileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processLogoFile(e.target.files[0]);
    }
  });

  // Support pasting image directly from clipboard (e.g. screenshot or copied image)
  window.addEventListener("paste", (e) => {
    const modal = document.getElementById("createTokenModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.indexOf("image") !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          processLogoFile(blob);
          break;
        }
      }
    }
  });
}

// Pre-upload logo to server/IPFS in background while user fills in other fields
async function preUploadLogoInBackground(file) {
  try {
    const ticker = (document.getElementById("newTokenTicker")?.value || "rh").trim().toLowerCase();

    // 0. Direct Pinata IPFS if configured
    if (IPFS_CONFIG && IPFS_CONFIG.pinataJwt) {
      try {
        const ipfsUrl = await uploadFileToPinataIpfs(file, ticker);
        if (ipfsUrl) {
          preUploadedServerUrl = ipfsUrl;
          console.log("⚡ [Background Upload] Logo pinned directly to IPFS:", ipfsUrl);
          return;
        }
      } catch (e) {}
    }

    // 1. Try PHP cPanel upload.php
    try {
      const phpFormData = new FormData();
      phpFormData.append('logo', file);
      phpFormData.append('ticker', ticker);
      const phpRes = await fetch('/upload.php', { method: 'POST', body: phpFormData });
      if (phpRes.ok) {
        const phpData = await phpRes.json();
        if (phpData.success && phpData.logoUrl) {
          preUploadedServerUrl = phpData.logoUrl;
          console.log("⚡ [Background Upload] Logo stored via upload.php:", preUploadedServerUrl);
          return;
        }
      }
    } catch (e) {}

    // 2. Try Node backend if connected
    if (isBackendConnected) {
      try {
        const formData = new FormData();
        formData.append('logo', file);
        formData.append('ticker', ticker);
        const res = await fetch(`${BACKEND_API_URL}/upload-logo`, { method: 'POST', body: formData });
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.logoUrl) {
            preUploadedServerUrl = data.logoUrl;
            console.log("⚡ [Background Upload] Logo stored via backend:", preUploadedServerUrl);
            return;
          }
        }
      } catch (e) {}
    }
  } catch (err) {
    console.warn("Background pre-upload error:", err);
  }
}

function processLogoFile(file) {
  if (!file.type || !file.type.startsWith("image/")) {
    alert("Please select a valid image file (PNG, JPG, SVG, WebP, GIF)!");
    return;
  }

  uploadedLogoFileRaw = file;
  preUploadedServerUrl = null;

  const reader = new FileReader();
  reader.onload = (e) => {
    uploadedLogoDataUrl = e.target.result;

    const dropzone = document.getElementById("logoUploadDropzone");
    const previewContainer = document.getElementById("logoPreviewContainer");
    const previewImg = document.getElementById("logoPreviewImg");
    const fileNameText = document.getElementById("logoFileName");

    if (previewImg) previewImg.src = uploadedLogoDataUrl;
    if (fileNameText) fileNameText.innerText = file.name || "uploaded_logo.png";

    if (dropzone) dropzone.classList.add("hidden");
    if (previewContainer) previewContainer.classList.remove("hidden");

    // Initiate background upload immediately
    preUploadLogoInBackground(file);
  };
  reader.readAsDataURL(file);
}

function removeUploadedLogo(e) {
  if (e) e.stopPropagation();
  uploadedLogoDataUrl = null;
  uploadedLogoFileRaw = null;
  preUploadedServerUrl = null;

  const fileInput = document.getElementById("newTokenLogoFile");
  if (fileInput) fileInput.value = "";

  document.getElementById("logoPreviewContainer")?.classList.add("hidden");
  document.getElementById("logoUploadDropzone")?.classList.remove("hidden");
}

let selectedTaxModel = "fair";

function selectTaxPreset(preset) {
  selectedTaxModel = preset;
  const customSection = document.getElementById("customTaxInputs");

  ["fair", "creator", "holder", "custom"].forEach(p => {
    const btn = document.getElementById(`taxPreset_${p}`);
    if (btn) {
      btn.className = "flex-1 py-2 px-2 rounded-xl text-center border text-xs font-semibold transition cursor-pointer " +
        (p === preset ? "bg-[#00C805]/15 border-[#00C805] text-white shadow-sm" : "bg-[#121721] border-gray-800 text-gray-400 hover:border-gray-700");
    }
  });

  if (preset === "fair") {
    document.getElementById("creatorTaxInput").value = "0.0";
    document.getElementById("holderTaxInput").value = "0.0";
    customSection.classList.add("hidden");
  } else if (preset === "creator") {
    document.getElementById("creatorTaxInput").value = "2.0";
    document.getElementById("holderTaxInput").value = "0.0";
    customSection.classList.add("hidden");
  } else if (preset === "holder") {
    document.getElementById("creatorTaxInput").value = "0.0";
    document.getElementById("holderTaxInput").value = "2.0";
    customSection.classList.add("hidden");
  } else if (preset === "custom") {
    customSection.classList.remove("hidden");
  }

  updateTaxSummary();
}

function updateTaxSummary() {
  const creatorTax = parseFloat(document.getElementById("creatorTaxInput").value) || 0;
  const holderTax = parseFloat(document.getElementById("holderTaxInput").value) || 0;
  const summaryElem = document.getElementById("taxSummaryText");

  if (creatorTax + holderTax > 10.0) {
    summaryElem.innerHTML = `<span class="text-red-400 font-bold">⚠️ Total tax cannot exceed 10.0%!</span>`;
    return;
  }

  summaryElem.innerHTML = `
    Total Trade Fee: <b class="text-white font-mono">${(1.0 + creatorTax + holderTax).toFixed(1)}%</b>
    <span class="text-gray-400">(1% Protocol + ${creatorTax.toFixed(1)}% Dev + ${holderTax.toFixed(1)}% Holders)</span>
  `;

  if (typeof window.updateDevBuyEstimate === 'function') {
    window.updateDevBuyEstimate();
  }
}

// --- Elegant Token Creation Success Modal ---
let successModalTimer = null;
let successModalInterval = null;

function showTokenCreatedSuccessModal(token, txHash, initialTokensBought = 0) {
  const modal = document.getElementById("createSuccessModal");
  if (!modal) {
    if (token) openTokenDetail(token.id);
    return;
  }

  const iconEl = document.getElementById("successModalTokenIcon");
  const nameEl = document.getElementById("successModalTokenName");
  const tickerEl = document.getElementById("successModalTokenTicker");
  const addrEl = document.getElementById("successModalContractAddr");
  const explorerLink = document.getElementById("successModalExplorerLink");
  const countdownEl = document.getElementById("successModalCountdown");
  const devBuyBadge = document.getElementById("successModalDevBuyBadge");
  const devBuyText = document.getElementById("successModalDevBuyText");

  if (iconEl) {
    iconEl.innerHTML = renderTokenIconHtml(token.icon, "w-12 h-12 text-2xl", token);
  }
  if (nameEl) nameEl.innerText = token.name || "Coin";
  if (tickerEl) tickerEl.innerText = `$${token.ticker || "TOKEN"}`;
  if (addrEl) {
    addrEl.innerText = token.address ? `Contract: ${token.address}` : "Bonding curve initialized";
  }
  if (explorerLink && txHash) {
    explorerLink.href = getExplorerUrl("tx", txHash);
    explorerLink.style.display = "flex";
  } else if (explorerLink) {
    explorerLink.style.display = "none";
  }

  const bitgetLink = document.getElementById("successModalBitgetSwapLink");
  if (bitgetLink) {
    if (token.address && token.address.startsWith("0x")) {
      bitgetLink.href = getBitgetSwapUrl(token.address);
      bitgetLink.style.display = "flex";
    } else {
      bitgetLink.style.display = "none";
    }
  }

  if (devBuyBadge && devBuyText) {
    if (initialTokensBought > 0) {
      devBuyText.innerHTML = `🛡️ Sniper Defense: <b class="text-white font-mono">${Math.round(initialTokensBought).toLocaleString()} $${token.ticker}</b> received in your wallet!`;
      devBuyBadge.classList.remove("hidden");
    } else {
      devBuyBadge.classList.add("hidden");
    }
  }

  lastCreatedToken = token;

  // Pre-switch to the token terminal in the background so it's fully ready
  openTokenDetail(token.id);

  modal.classList.remove("hidden");

  let remaining = 4;
  if (countdownEl) countdownEl.innerText = remaining;

  if (successModalInterval) clearInterval(successModalInterval);
  if (successModalTimer) clearTimeout(successModalTimer);

  successModalInterval = setInterval(() => {
    remaining--;
    if (countdownEl) countdownEl.innerText = Math.max(0, remaining);
    if (remaining <= 0) {
      clearInterval(successModalInterval);
    }
  }, 1000);

  successModalTimer = setTimeout(() => {
    dismissSuccessModal();
  }, (remaining + 0.5) * 1000);
}

function dismissSuccessModal() {
  if (successModalInterval) clearInterval(successModalInterval);
  if (successModalTimer) clearTimeout(successModalTimer);
  const modal = document.getElementById("createSuccessModal");
  if (modal) {
    modal.classList.add("hidden");
  }
  if (activeToken) {
    openTokenDetail(activeToken.id);
  }
}

async function openCreateModal() {
  document.getElementById("createTokenModal").classList.remove("hidden");
  selectTaxPreset("fair");
  removeUploadedLogo();
  ['newTokenWebsite', 'newTokenTwitter', 'newTokenTelegram', 'newTokenYoutube', 'newTokenDiscord'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  // Query on-chain creation fee from factory if configured
  if (!isChainFactoryConfigured(ACTIVE_CHAIN_ID)) {
    document.getElementById("createModalFeeNotice")?.classList.add("hidden");
    return;
  }
  try {
    const factory = new ethers.Contract(FACTORY_CONTRACT_ADDRESS, FACTORY_ABI, rpcProvider);
    const feeWei = await factory.creationFee();
    const feeNotice = document.getElementById("createModalFeeNotice");
    const feeAmount = document.getElementById("createModalFeeAmount");
    if (feeNotice && feeAmount) {
      if (feeWei > 0n) {
        feeAmount.innerText = `${ethers.formatEther(feeWei)} ${getNativeSymbol()}`;
        feeNotice.classList.remove("hidden");
      } else {
        feeNotice.classList.add("hidden");
      }
    }
  } catch (errFee) {
    // If legacy factory without creationFee method, keep hidden
    document.getElementById("createModalFeeNotice")?.classList.add("hidden");
  }
}

function closeCreateModal() {
  document.getElementById("createTokenModal").classList.add("hidden");
  removeUploadedLogo();
  ['newTokenWebsite', 'newTokenTwitter', 'newTokenTelegram', 'newTokenYoutube', 'newTokenDiscord'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

// --- Helper: Create Tiny Compressed Thumbnail for On-Chain / WebP Storage ---
function createCompressedThumbnail(dataUrl, width = 64, height = 64) {
  return new Promise((resolve) => {
    if (!dataUrl || !dataUrl.startsWith("data:image/")) return resolve(dataUrl);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        try {
          const webpData = canvas.toDataURL("image/webp", 0.75);
          if (webpData && webpData.length < 2500) return resolve(webpData);
        } catch (e) {}
        resolve(canvas.toDataURL("image/jpeg", 0.65));
      } catch (err) {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

window.setDevBuyPreset = function(val) {
  const input = document.getElementById("newTokenDevBuy");
  if (input) {
    input.value = val > 0 ? val.toString() : "";
    input.focus();
    updateDevBuyEstimate();
  }
};

window.updateDevBuyEstimate = function() {
  const input = document.getElementById("newTokenDevBuy");
  const box = document.getElementById("devBuyEstimateBox");
  const amountEl = document.getElementById("devBuyEstimateAmount");
  if (!input || !box || !amountEl) return;

  const ethVal = parseFloat(input.value) || 0;
  if (ethVal < 0.0001) {
    box.classList.add("hidden");
    return;
  }

  // Curve constant product estimate exactly matching RobinhoodBondingCurve.sol:
  // VIRTUAL_ETH = 0.5 ETH, TOKENS_FOR_CURVE = 800,000,000
  const creatorTax = parseFloat(document.getElementById("creatorTaxInput")?.value) || 0;
  const holderTax = parseFloat(document.getElementById("holderTaxInput")?.value) || 0;
  const totalTaxPct = (AMM_PARAMS.PROTOCOL_FEE_PERCENT * 100) + creatorTax + holderTax;
  const netEth = ethVal * (1 - (totalTaxPct / 100));

  const currentEth = AMM_PARAMS.VIRTUAL_ETH;
  const newEth = currentEth + netEth;
  const k = AMM_PARAMS.VIRTUAL_ETH * AMM_PARAMS.TOKENS_FOR_CURVE;
  const newTokenReserve = k / newEth;
  const tokensOut = Math.max(0, AMM_PARAMS.TOKENS_FOR_CURVE - newTokenReserve);

  const ticker = document.getElementById("newTokenTicker")?.value.trim().toUpperCase().replace("$", "") || "tokens";
  amountEl.innerText = `~${Math.round(tokensOut).toLocaleString()} $${ticker}`;
  box.classList.remove("hidden");
};

async function handleCreateTokenSubmit(e) {
  e.preventDefault();

  if (!userWallet.connected || !browserSigner) {
    alert("Please connect your Web3 wallet first to deploy a coin on Robinhood Chain Mainnet!");
    await connectWallet();
    if (!userWallet.connected || !browserSigner) return;
  }

  const name = document.getElementById("newTokenName").value.trim();
  const ticker = document.getElementById("newTokenTicker").value.trim().toUpperCase().replace("$", "");
  const desc = document.getElementById("newTokenDesc").value.trim();
  const devBuyInputEl = document.getElementById("newTokenDevBuy");
  const devBuyRawStr = devBuyInputEl ? devBuyInputEl.value.trim() : "";
  const devBuyEth = parseFloat(devBuyRawStr) || 0;

  // Enforce minimum 0.0001 ETH if Sniper Defense (Optional Initial Buy) is used
  if (devBuyEth > 0 && devBuyEth < 0.0001) {
    alert(`⚠️ Sniper Defense (Initial Buy) minimum is 0.0001 ${getNativeSymbol()}.\n\nPlease enter at least 0.0001 ${getNativeSymbol()}, or clear the field (0) to skip initial buy.`);
    return;
  }

  // Optional Social Media and Community Links
  const website = document.getElementById("newTokenWebsite")?.value.trim() || "";
  const twitter = document.getElementById("newTokenTwitter")?.value.trim() || "";
  const telegram = document.getElementById("newTokenTelegram")?.value.trim() || "";
  const youtube = document.getElementById("newTokenYoutube")?.value.trim() || "";
  const discord = document.getElementById("newTokenDiscord")?.value.trim() || "";

  const formattedWebsite = formatSocialUrl(website, 'website');
  const formattedTwitter = formatSocialUrl(twitter, 'twitter');
  const formattedTelegram = formatSocialUrl(telegram, 'telegram');
  const formattedYoutube = formatSocialUrl(youtube, 'youtube');
  const formattedDiscord = formatSocialUrl(discord, 'discord');

  const directLogoUrl = document.getElementById("newTokenLogoUrl")?.value.trim();

  // Validate that user provided an uploaded image file or direct image URL
  if (!uploadedLogoFileRaw && !uploadedLogoDataUrl && !directLogoUrl) {
    alert("Please upload a logo image or enter a direct image URL for your token!");
    return;
  }

  let finalIcon = directLogoUrl || preUploadedServerUrl || uploadedLogoDataUrl || DEFAULT_TOKEN_LOGO;

  const creatorTax = parseFloat(document.getElementById("creatorTaxInput").value) || 0;
  const holderTax = parseFloat(document.getElementById("holderTaxInput").value) || 0;

  if (creatorTax + holderTax > 10.0) {
    alert("Combined tax cannot exceed 10%!");
    return;
  }

  if (!name || !ticker || !desc) {
    alert("Please fill all required token fields!");
    return;
  }

  const estimatedCreationFee = 0.0003;
  const totalEthNeeded = estimatedCreationFee + devBuyEth;
  if (totalEthNeeded > userWallet.balanceEth) {
    alert(`Insufficient ${getNativeSymbol()} balance in your connected wallet!\n\nYour balance: ${userWallet.balanceEth.toFixed(4)} ${getNativeSymbol()}\nRequired: ~${totalEthNeeded.toFixed(4)} ${getNativeSymbol()} (${estimatedCreationFee} creation fee + ${devBuyEth > 0 ? `${devBuyEth} initial buy + ` : ''}gas)`);
    return;
  }

  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.innerText : "Deploy Coin";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerText = "Confirm in MetaMask...";
  }

  // Handle Logo Upload (Direct IPFS, cPanel PHP with IPFS, Node backend with IPFS, or Canvas Thumbnail)
  if (uploadedLogoFileRaw && !directLogoUrl && !preUploadedServerUrl) {
    if (submitBtn) submitBtn.innerText = "Storing Coin Logo on IPFS...";
    let uploadSuccess = false;

    // 0. Try direct browser Pinata IPFS upload (if configured in frontend)
    if (IPFS_CONFIG && IPFS_CONFIG.pinataJwt) {
      try {
        const ipfsDirectUrl = await uploadFileToPinataIpfs(uploadedLogoFileRaw, ticker);
        if (ipfsDirectUrl) {
          finalIcon = ipfsDirectUrl;
          uploadSuccess = true;
          preUploadedServerUrl = ipfsDirectUrl;
          console.log("🌐 [IPFS] Logo pinned directly to IPFS:", finalIcon);
        }
      } catch (errDirectIpfs) {
        console.warn("Direct IPFS upload error:", errDirectIpfs);
      }
    }

    // 1. Try Namecheap cPanel native upload.php (auto-pins to IPFS if server key configured, + local backup)
    if (!uploadSuccess) {
      try {
        const phpFormData = new FormData();
        phpFormData.append('logo', uploadedLogoFileRaw);
        phpFormData.append('ticker', ticker);
        const phpRes = await fetch('/upload.php', { method: 'POST', body: phpFormData });
        if (phpRes.ok) {
          const phpData = await phpRes.json();
          if (phpData.success && phpData.logoUrl) {
            finalIcon = phpData.logoUrl;
            uploadSuccess = true;
            preUploadedServerUrl = phpData.logoUrl;
            console.log(`✅ Logo stored via upload.php (Storage: ${phpData.storage || 'local'}):`, finalIcon);
          }
        }
      } catch (errPhp) {
        // Quietly fall through
      }
    }

    // 2. Try Node.js backend if connected
    if (!uploadSuccess && isBackendConnected) {
      try {
        const formData = new FormData();
        formData.append('logo', uploadedLogoFileRaw);
        formData.append('ticker', ticker);
        const uploadRes = await fetch(`${BACKEND_API_URL}/upload-logo`, {
          method: 'POST',
          body: formData
        });
        const uploadData = await uploadRes.json();
        if (uploadData.success && uploadData.logoUrl) {
          finalIcon = uploadData.logoUrl;
          uploadSuccess = true;
          preUploadedServerUrl = uploadData.logoUrl;
          console.log(`✅ Logo stored via Node.js backend (Storage: ${uploadData.storage || 'local'}):`, finalIcon);
        }
      } catch (err) {
        console.warn("Could not upload to backend:", err);
      }
    }

    // 3. If no server upload endpoint exists, compress to compact thumbnail
    if (!uploadSuccess && uploadedLogoDataUrl) {
      try {
        const thumb = await createCompressedThumbnail(uploadedLogoDataUrl, 64, 64);
        if (thumb && thumb.length < 2500) {
          finalIcon = thumb;
        }
      } catch (e) {
        console.warn("Thumbnail generation error:", e);
      }
    }
  } else if (preUploadedServerUrl && !directLogoUrl) {
    finalIcon = preUploadedServerUrl;
  }

  try {
    const activeChain = getActiveChain();
    if (!isChainFactoryConfigured(ACTIVE_CHAIN_ID)) {
      alert(`⚠️ Factory contract not configured for ${activeChain.chainName} (Chain ID ${ACTIVE_CHAIN_ID}) yet.\n\nPlease deploy the Factory via deploy.html?chain=${ACTIVE_CHAIN_ID} or configure its address in the Network Selector.`);
      return;
    }

    // 1. Verify that the user is connected to the Active Chain
    const net = await browserProvider.getNetwork();
    if (Number(net.chainId) !== ACTIVE_CHAIN_ID) {
      alert(`⚠️ Wrong Network!\n\nPlease switch your wallet to ${activeChain.chainName} (Chain ID ${ACTIVE_CHAIN_ID}) to deploy a coin.`);
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: activeChain.chainId }],
        });
      } catch (swErr) {
        if (swErr.code === 4902 || swErr?.data?.originalError?.code === 4902) {
          try {
            await window.ethereum.request({
              method: "wallet_addEthereumChain",
              params: [getWalletChainParams(activeChain)],
            });
          } catch (addErr) {}
        }
        console.warn(swErr);
      }
      return;
    }

    // 2. Verify that the Factory Contract has deployed bytecode on-chain
    const factoryCode = await browserProvider.getCode(FACTORY_CONTRACT_ADDRESS);
    if (!factoryCode || factoryCode === "0x" || factoryCode === "0x0") {
      alert("⚠️ Protocol contracts are currently undergoing maintenance. Please try again shortly.");
      return;
    }

    const factory = new ethers.Contract(FACTORY_CONTRACT_ADDRESS, FACTORY_ABI, browserSigner);
    const creatorTaxBps = Math.round(creatorTax * 100);
    const holderTaxBps = Math.round(holderTax * 100);
    let devBuyWei = 0n;
    if (devBuyEth >= 0.0001) {
      try {
        const cleanStr = devBuyRawStr && !isNaN(Number(devBuyRawStr)) && Number(devBuyRawStr) > 0
          ? Number(devBuyRawStr).toFixed(18).replace(/\.?0+$/, "")
          : devBuyEth.toString();
        devBuyWei = ethers.parseEther(cleanStr);
      } catch (errWei) {
        console.warn("Could not parse devBuyWei, falling back:", errWei);
        devBuyWei = ethers.parseUnits(devBuyEth.toFixed(8), 18);
      }
    }

    // Sanitize on-chain logo URL
    let onChainLogo = finalIcon;
    if (onChainLogo.startsWith("data:image/") && onChainLogo.length > 2500) {
      try {
        const microThumb = await createCompressedThumbnail(onChainLogo, 48, 48);
        if (microThumb && microThumb.length < 2500) {
          onChainLogo = microThumb;
        } else {
          onChainLogo = DEFAULT_TOKEN_LOGO;
        }
      } catch (e) {
        onChainLogo = DEFAULT_TOKEN_LOGO;
      }
    }

    // Construct full decentralized JSON metadata to store directly on-chain on Robinhood Chain
    const onChainMetadataObj = {
      name: name,
      symbol: ticker,
      description: desc,
      image: onChainLogo,
      website: formattedWebsite,
      twitter: formattedTwitter,
      telegram: formattedTelegram,
      youtube: formattedYoutube,
      discord: formattedDiscord,
      creator: userWallet.address,
      createdAt: Date.now()
    };
    const onChainMetadataUri = JSON.stringify(onChainMetadataObj);

    // Check if factory requires an upfront creation fee
    let creationFeeWei = 0n;
    try {
      creationFeeWei = await factory.creationFee();
    } catch (errFee) {
      creationFeeWei = ethers.parseEther("0.0003");
    }

    if (submitBtn) {
      submitBtn.innerText = devBuyEth >= 0.0001
        ? "1/2 Deploying Coin on Robinhood Chain..."
        : "Deploying on Robinhood Chain...";
    }

    // IMPORTANT: Pass ONLY creationFeeWei to factory.createToken!
    // Never send devBuyEth into factory.createToken, because the factory contract
    // is the caller/msg.sender of curve.buyTokens and does not forward tokens to the user.
    const tx = await factory.createToken(
      name,
      ticker,
      onChainMetadataUri,
      creatorTaxBps,
      holderTaxBps,
      { value: creationFeeWei }
    );

    if (submitBtn) submitBtn.innerText = "Confirming Deployment...";
    const receipt = await tx.wait();

    let deployedTokenAddress = null;
    let deployedCurveAddress = null;

    // Parse TokenCreated event from receipt
    for (const log of receipt.logs) {
      try {
        const parsed = factory.interface.parseLog(log);
        if (parsed && parsed.name === 'TokenCreated') {
          deployedTokenAddress = parsed.args.tokenAddress;
          deployedCurveAddress = parsed.args.curveAddress;
          break;
        }
      } catch (ign) {}
    }

    if (!deployedTokenAddress) {
      try {
        const total = await factory.totalLaunches();
        deployedCurveAddress = await factory.allCurves(total - 1n);
        const curveContract = new ethers.Contract(deployedCurveAddress, BONDING_CURVE_ABI, browserProvider);
        deployedTokenAddress = await curveContract.token();
      } catch (err) {
        console.warn("Could not fetch addresses:", err);
      }
    }

    // Step 2: Execute Sniper Defense Initial Buy directly from the user's wallet!
    // This ensures tokens are transferred DIRECTLY into the creator's wallet!
    let tokensBoughtAmount = 0;
    let buyTxHash = null;

    if (devBuyEth >= 0.0001 && deployedCurveAddress) {
      try {
        if (submitBtn) {
          submitBtn.innerText = `2/2 Executing Sniper Defense Buy (${devBuyEth} ${getNativeSymbol()})...`;
        }
        const curveContract = new ethers.Contract(deployedCurveAddress, BONDING_CURVE_ABI, browserSigner);
        const buyTx = await curveContract.buyTokens(0n, { value: devBuyWei });
        const buyReceipt = await buyTx.wait();
        buyTxHash = buyReceipt.hash;
        console.log(`✅ Sniper Defense Initial Buy Confirmed! Tx: ${buyTxHash}`);

        // Read exact on-chain balance credited to the user
        if (deployedTokenAddress) {
          try {
            const tokenContract = new ethers.Contract(deployedTokenAddress, ERC20_ABI, browserProvider);
            const userBalWei = await tokenContract.balanceOf(userWallet.address);
            tokensBoughtAmount = parseFloat(ethers.formatEther(userBalWei));
            userWallet.holdings[deployedTokenAddress] = tokensBoughtAmount;
            console.log(`💰 User token balance credited: ${tokensBoughtAmount.toLocaleString()} $${ticker}`);
          } catch (balErr) {
            console.warn("Could not fetch user token balance:", balErr);
          }
        }
      } catch (buyErr) {
        console.error("Sniper defense buy error:", buyErr);
        alert(`⚠️ Coin deployed successfully, but Sniper Defense initial buy was cancelled or failed:\n${buyErr.reason || buyErr.message || buyErr}\n\nYou can still buy tokens manually on the trade terminal!`);
      }
    }

    // Step 3: Automatic Canonical Uniswap v4 Pool Initialization
    // Immediately initializes the canonical pool on Uniswap v4 PoolManager (0x8366a39cc670b4001a1121b8f6a443a643e40951)
    // so DEX aggregators (Bitget Swap, GeckoTerminal, etc.) can discover, quote, and swap immediately from block 0!
    let autoV4PoolId = null;
    let poolInitTxHash = null;

    if (deployedTokenAddress && deployedTokenAddress.startsWith("0x")) {
      try {
        if (submitBtn) {
          submitBtn.innerText = "Activating Uniswap v4 Pool (Bitget Swap)...";
        }
        const poolManagerAddress = (typeof UNISWAP_V4_POOL_MANAGER !== 'undefined' && UNISWAP_V4_POOL_MANAGER)
          ? UNISWAP_V4_POOL_MANAGER
          : '0x8366a39cc670b4001a1121b8f6a443a643e40951';

        const poolKey = {
          currency0: '0x0000000000000000000000000000000000000000',
          currency1: deployedTokenAddress,
          fee: 3000,
          tickSpacing: 60,
          hooks: '0x0000000000000000000000000000000000000000'
        };

        const sqrtPriceX96 = 3169126500570573503741758013440000n; // 40,000 * 2^96 = 1.6 Billion tokens / ETH (Exact bonding curve initial price)
        const poolManagerAbi = [
          "function initialize(tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks) key, uint160 sqrtPriceX96) external returns (int24 tick)"
        ];

        console.log(`🦄 [Uniswap v4] Automatically initializing canonical pool for $${ticker} (${deployedTokenAddress})...`);
        const pmContract = new ethers.Contract(poolManagerAddress, poolManagerAbi, browserSigner);
        const initTx = await pmContract.initialize(poolKey, sqrtPriceX96);
        const initReceipt = await initTx.wait();
        poolInitTxHash = initReceipt.hash;
        console.log(`✅ [Uniswap v4] Pool initialized! Tx: ${poolInitTxHash}`);

        // Compute canonical pool ID: keccak256(abi.encode(poolKey))
        autoV4PoolId = ethers.keccak256(
          ethers.AbiCoder.defaultAbiCoder().encode(
            ["tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks)"],
            [poolKey]
          )
        );
        console.log(`🦄 [Uniswap v4] Pool ID: ${autoV4PoolId}`);

        // Register pool with backend
        try {
          await fetch(`${BACKEND_API_URL}/tokens/${deployedTokenAddress}/uniswap-pool`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              poolId: autoV4PoolId,
              poolManager: poolManagerAddress,
              txHash: poolInitTxHash
            })
          });
        } catch (apiErr) {
          console.warn("Could not register pool with backend:", apiErr);
        }
      } catch (poolErr) {
        console.warn("Uniswap v4 automatic pool initialization note:", poolErr);
        // Fallback: derive poolId so Bitget and aggregator links are immediately functional
        try {
          const poolKey = {
            currency0: '0x0000000000000000000000000000000000000000',
            currency1: deployedTokenAddress,
            fee: 3000,
            tickSpacing: 60,
            hooks: '0x0000000000000000000000000000000000000000'
          };
          autoV4PoolId = ethers.keccak256(
            ethers.AbiCoder.defaultAbiCoder().encode(
              ["tuple(address currency0, address currency1, uint24 fee, int24 tickSpacing, address hooks)"],
              [poolKey]
            )
          );
        } catch (calcErr) {}
      }
    }

    const shortCreator = userWallet.address.slice(0, 6) + "..." + userWallet.address.slice(-4);
    const initialEthReserve = (tokensBoughtAmount > 0 && devBuyEth >= 0.0001) ? devBuyEth : 0.0;

    const currentPriceEth = (AMM_PARAMS.VIRTUAL_ETH + initialEthReserve) / AMM_PARAMS.TOKENS_FOR_CURVE;
    const newToken = {
      id: deployedTokenAddress || `token_${Date.now()}`,
      address: deployedTokenAddress,
      curveAddress: deployedCurveAddress,
      ticker: ticker,
      name: name,
      description: desc,
      icon: finalIcon,
      creator: shortCreator,
      rawCreator: userWallet.address,
      creatorAddress: userWallet.address.toLowerCase(),
      createdAgo: "Just now",
      realEth: initialEthReserve,
      tokensLeft: AMM_PARAMS.TOKENS_FOR_CURVE - tokensBoughtAmount,
      priceEth: currentPriceEth,
      marketCapUsd: Math.round(((AMM_PARAMS.VIRTUAL_ETH + initialEthReserve) * (AMM_PARAMS.TOTAL_SUPPLY / AMM_PARAMS.TOKENS_FOR_CURVE)) * ethUsdPrice),
      change24h: 0.0,
      volume24hUsd: initialEthReserve * ethUsdPrice,
      graduated: false,
      uniswapV4Pool: autoV4PoolId,
      uniswapV4Tx: poolInitTxHash,
      creatorTax: creatorTax,
      holderTax: holderTax,
      website: formattedWebsite,
      twitter: formattedTwitter,
      telegram: formattedTelegram,
      youtube: formattedYoutube,
      discord: formattedDiscord,
      history: [AMM_PARAMS.VIRTUAL_ETH, (AMM_PARAMS.VIRTUAL_ETH + initialEthReserve)]
    };

    // Save to backend database
    if (isBackendConnected && deployedTokenAddress) {
      try {
        await fetch(`${BACKEND_API_URL}/tokens`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: deployedTokenAddress,
            curveAddress: deployedCurveAddress,
            chainId: ACTIVE_CHAIN_ID,
            name: name,
            symbol: ticker,
            description: desc,
            logoUrl: finalIcon,
            creator: userWallet.address,
            creatorTaxBps: creatorTaxBps,
            holderTaxBps: holderTaxBps,
            initialEth: initialEthReserve,
            uniswapV4Pool: autoV4PoolId,
            websiteUrl: formattedWebsite,
            twitterUrl: formattedTwitter,
            telegramUrl: formattedTelegram,
            youtubeUrl: formattedYoutube,
            discordUrl: formattedDiscord
          })
        });

        // Record initial buy trade if executed
        if (tokensBoughtAmount > 0) {
          await fetch(`${BACKEND_API_URL}/tokens/${deployedTokenAddress}/trades`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              trader: userWallet.address,
              chainId: ACTIVE_CHAIN_ID,
              isBuy: true,
              ethAmount: devBuyEth,
              tokenAmount: tokensBoughtAmount,
              txHash: buyTxHash || receipt.hash
            })
          });
        }
      } catch (e) {
        console.warn("Could not post new token to backend:", e);
      }
    }

    if (deployedTokenAddress) {
      try {
        localStorage.setItem(`rh_token_logo_${deployedTokenAddress.toLowerCase()}`, finalIcon || uploadedLogoDataUrl);
        localStorage.setItem(`rh_token_logo_${ticker.toUpperCase()}`, finalIcon || uploadedLogoDataUrl);
        if (autoV4PoolId) {
          localStorage.setItem(`rh_v4_pool_${deployedTokenAddress.toLowerCase()}`, autoV4PoolId);
        }

        // Save to universal social stores (PHP, Node, LocalStorage)
        await saveTokenSocials(newToken, {
          website: formattedWebsite,
          twitter: formattedTwitter,
          telegram: formattedTelegram,
          youtube: formattedYoutube,
          discord: formattedDiscord
        });

        // Save to user launched registry so it appears on profile instantly
        const userLaunchedKey = `rh_user_launched_${userWallet.address.toLowerCase()}`;
        let myLaunched = [];
        try {
          myLaunched = JSON.parse(localStorage.getItem(userLaunchedKey) || '[]');
        } catch (e) { myLaunched = []; }
        if (!myLaunched.includes(deployedTokenAddress.toLowerCase())) {
          myLaunched.push(deployedTokenAddress.toLowerCase());
          localStorage.setItem(userLaunchedKey, JSON.stringify(myLaunched));
        }
      } catch (e) {}
    }

    tokens.unshift(newToken);
    if (tokensBoughtAmount > 0) {
      userWallet.holdings[newToken.id] = tokensBoughtAmount;
    }
    try {
      localStorage.setItem(getChainTokensCacheKey(ACTIVE_CHAIN_ID), JSON.stringify(tokens));
    } catch (e) {}
    closeCreateModal();
    renderTokenGrid();
    renderKothBanner();
    await refreshUserWalletData();
    setTimeout(fetchOnChainTokens, 3000);

    // Elegant Success Modal with automatic transition to Token Page
    showTokenCreatedSuccessModal(newToken, buyTxHash || receipt.hash, tokensBoughtAmount);
  } catch (err) {
    console.error("Token creation error:", err);
    alert("Transaction failed or rejected: " + (err.reason || err.message || err));
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerText = originalBtnText;
    }
  }
}

async function selectToken(tokenId) {
  const found = tokens.find(t => t.id === tokenId);
  if (found) {
    activeToken = found;
    renderTerminal();
    await fetchTokenTrades(activeToken);
    drawChart();
    if (userWallet.connected) {
      await refreshUserWalletData();
    }
    if (window.innerWidth < 768) {
      document.getElementById("tradingTerminalSection")?.scrollIntoView({ behavior: "smooth" });
    }
  }
}

function postComment() {
  const input = document.getElementById("commentInput");
  const text = input?.value.trim();
  if (!text) return;

  comments.unshift({
    user: userWallet.connected && userWallet.address ? (userWallet.address.slice(0, 6) + "..." + userWallet.address.slice(-4)) : "AnonTrader",
    text: text,
    time: "Just now",
    avatar: "🚀"
  });

  input.value = "";
  renderComments();
}

function setPresetAmount(amount) {
  document.getElementById("swapInputAmount").value = amount;
  updateSwapEstimate();
}

function setPresetPercent(percent) {
  if (swapMode === "sell") {
    const holding = activeToken ? (userWallet.holdings[activeToken.id] || userWallet.holdings[activeToken.address] || 0) : 0;
    if (percent === 100) {
      document.getElementById("swapInputAmount").value = holding > 0 ? holding : "0";
    } else {
      const amount = (holding * percent) / 100;
      document.getElementById("swapInputAmount").value = amount >= 1 ? Math.floor(amount) : (amount > 0 ? amount.toFixed(4) : "0");
    }
  } else {
    const maxEth = Math.max(0, userWallet.balanceEth - 0.001);
    const amount = (maxEth * percent) / 100;
    document.getElementById("swapInputAmount").value = (amount > 0) ? amount.toFixed(4) : "0";
  }
  updateSwapEstimate();
}

function setMaxAmount() {
  if (swapMode === "buy") {
    const maxEth = Math.max(0, userWallet.balanceEth - 0.001);
    document.getElementById("swapInputAmount").value = maxEth > 0 ? maxEth.toFixed(4) : "0";
  } else {
    const maxTokens = activeToken ? (userWallet.holdings[activeToken.id] || userWallet.holdings[activeToken.address] || 0) : 0;
    document.getElementById("swapInputAmount").value = maxTokens > 0 ? maxTokens : "0";
  }
  updateSwapEstimate();
}

function setDeviceMode(mode) {
  const container = document.getElementById("appContainer");
  const btnAuto = document.getElementById("deviceBtnAuto");
  const btnPhone = document.getElementById("deviceBtnPhone");
  const btnPc = document.getElementById("deviceBtnPc");

  [btnAuto, btnPhone, btnPc].forEach(b => {
    b.classList.remove("bg-[#00C805]", "text-black");
    b.classList.add("text-gray-400");
  });

  if (mode === "phone") {
    container.className = "mobile-view-container my-6";
    btnPhone.classList.add("bg-[#00C805]", "text-black");
  } else if (mode === "pc") {
    container.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6";
    btnPc.classList.add("bg-[#00C805]", "text-black");
  } else {
    container.className = "w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6";
    btnAuto.classList.add("bg-[#00C805]", "text-black");
  }
  setTimeout(drawChart, 100);
}

function setupEventListeners() {
  window.addEventListener("resize", drawChart);
  document.getElementById("searchInput")?.addEventListener("input", renderTokenGrid);

  document.querySelectorAll("[data-filter]").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach(t => {
        t.classList.remove("bg-[#181f2c]", "text-[#00C805]", "border-[#00C805]/40");
        t.classList.add("text-gray-400");
      });
      tab.classList.add("bg-[#181f2c]", "text-[#00C805]", "border-[#00C805]/40");
      activeTab = tab.getAttribute("data-filter");
      renderTokenGrid();
      if (isBackendConnected) {
        fetchTokensFromDb();
      }
    });
  });
}

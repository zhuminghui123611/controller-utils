"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkNickname = exports.BlockExplorerUrl = exports.NetworksTicker = exports.ChainId = exports.BuiltInNetworkName = exports.isInfuraNetworkType = exports.isNetworkType = exports.NetworkType = exports.CustomNetworkType = exports.InfuraNetworkType = void 0;
/**
 * The names of built-in Infura networks
 */
exports.InfuraNetworkType = {
    mainnet: 'mainnet',
    goerli: 'goerli',
    sepolia: 'sepolia',
    'linea-goerli': 'linea-goerli',
    'linea-sepolia': 'linea-sepolia',
    'linea-mainnet': 'linea-mainnet',
    'base-mainnet': 'base-mainnet',
};
/**
 * Custom network types that are not part of Infura.
 */
exports.CustomNetworkType = {
    'megaeth-testnet': 'megaeth-testnet',
    'monad-testnet': 'monad-testnet',
};
/**
 * The "network type"; either the name of a built-in network, or "rpc" for custom networks.
 */
exports.NetworkType = {
    ...exports.InfuraNetworkType,
    ...exports.CustomNetworkType,
    rpc: 'rpc',
};
/**
 * A helper to determine whether a given input is NetworkType.
 *
 * @param val - the value to check whether it is NetworkType or not.
 * @returns boolean indicating whether or not the argument is NetworkType.
 */
function isNetworkType(val) {
    return Object.values(exports.NetworkType).includes(val);
}
exports.isNetworkType = isNetworkType;
/**
 * A type guard to determine whether the input is an InfuraNetworkType.
 *
 * @param value - The value to check.
 * @returns True if the given value is within the InfuraNetworkType enum,
 * false otherwise.
 */
function isInfuraNetworkType(value) {
    const infuraNetworkTypes = Object.keys(exports.InfuraNetworkType);
    return infuraNetworkTypes.includes(value);
}
exports.isInfuraNetworkType = isInfuraNetworkType;
/**
 * Names of networks built into the wallet.
 *
 * This includes both Infura and non-Infura networks.
 */
var BuiltInNetworkName;
(function (BuiltInNetworkName) {
    BuiltInNetworkName["Mainnet"] = "mainnet";
    BuiltInNetworkName["Goerli"] = "goerli";
    BuiltInNetworkName["Sepolia"] = "sepolia";
    BuiltInNetworkName["LineaGoerli"] = "linea-goerli";
    BuiltInNetworkName["LineaSepolia"] = "linea-sepolia";
    BuiltInNetworkName["LineaMainnet"] = "linea-mainnet";
    BuiltInNetworkName["Aurora"] = "aurora";
    BuiltInNetworkName["MegaETHTestnet"] = "megaeth-testnet";
    BuiltInNetworkName["MonadTestnet"] = "monad-testnet";
    BuiltInNetworkName["BaseMainnet"] = "base-mainnet";
})(BuiltInNetworkName || (exports.BuiltInNetworkName = BuiltInNetworkName = {}));
/**
 * Decimal string chain IDs of built-in networks, by name.
 *
 * `toHex` not invoked to avoid cyclic dependency
 */
exports.ChainId = {
    [BuiltInNetworkName.Mainnet]: '0x1',
    [BuiltInNetworkName.Goerli]: '0x5',
    [BuiltInNetworkName.Sepolia]: '0xaa36a7',
    [BuiltInNetworkName.Aurora]: '0x4e454152',
    [BuiltInNetworkName.LineaGoerli]: '0xe704',
    [BuiltInNetworkName.LineaSepolia]: '0xe705',
    [BuiltInNetworkName.LineaMainnet]: '0xe708',
    [BuiltInNetworkName.MegaETHTestnet]: '0x18c6',
    [BuiltInNetworkName.MonadTestnet]: '0x279f',
    [BuiltInNetworkName.BaseMainnet]: '0x2105', // toHex(8453)
};
var NetworksTicker;
(function (NetworksTicker) {
    NetworksTicker["mainnet"] = "ETH";
    NetworksTicker["goerli"] = "GoerliETH";
    NetworksTicker["sepolia"] = "SepoliaETH";
    NetworksTicker["linea-goerli"] = "LineaETH";
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    NetworksTicker["linea-sepolia"] = "LineaETH";
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    NetworksTicker["linea-mainnet"] = "ETH";
    NetworksTicker["megaeth-testnet"] = "MegaETH";
    NetworksTicker["monad-testnet"] = "MON";
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    NetworksTicker["base-mainnet"] = "ETH";
    NetworksTicker["rpc"] = "";
})(NetworksTicker || (exports.NetworksTicker = NetworksTicker = {}));
exports.BlockExplorerUrl = {
    [BuiltInNetworkName.Mainnet]: 'https://etherscan.io',
    [BuiltInNetworkName.Goerli]: 'https://goerli.etherscan.io',
    [BuiltInNetworkName.Sepolia]: 'https://sepolia.etherscan.io',
    [BuiltInNetworkName.LineaGoerli]: 'https://goerli.lineascan.build',
    [BuiltInNetworkName.LineaSepolia]: 'https://sepolia.lineascan.build',
    [BuiltInNetworkName.LineaMainnet]: 'https://lineascan.build',
    [BuiltInNetworkName.MegaETHTestnet]: 'https://megaexplorer.xyz',
    [BuiltInNetworkName.MonadTestnet]: 'https://testnet.monadexplorer.com',
    [BuiltInNetworkName.BaseMainnet]: 'https://basescan.org',
};
exports.NetworkNickname = {
    [BuiltInNetworkName.Mainnet]: 'Ethereum Mainnet',
    [BuiltInNetworkName.Goerli]: 'Goerli',
    [BuiltInNetworkName.Sepolia]: 'Sepolia',
    [BuiltInNetworkName.LineaGoerli]: 'Linea Goerli',
    [BuiltInNetworkName.LineaSepolia]: 'Linea Sepolia',
    [BuiltInNetworkName.LineaMainnet]: 'Linea',
    [BuiltInNetworkName.MegaETHTestnet]: 'Mega Testnet',
    [BuiltInNetworkName.MonadTestnet]: 'Monad Testnet',
    [BuiltInNetworkName.BaseMainnet]: 'Base Mainnet',
};
//# sourceMappingURL=types.cjs.map
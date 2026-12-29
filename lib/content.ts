export type PanelId = 'ormic' | 'status' | 'progress' | 'privacy' | 'terms'

export const ORMIC_CA = '0x65Df867Dac81a093780fA3A8564920F279BccCCC'
export const X_URL = 'https://x.com/ormicswarm'
export const BUY_URL = 'https://www.clanker.world/clanker/0x65Df867Dac81a093780fA3A8564920F279BccCCC'
export const BASESCAN_URL = 'https://basescan.org/token/0x65Df867Dac81a093780fA3A8564920F279BccCCC'
export const CHART_URL =
  'https://www.geckoterminal.com/id/base/pools/0xf065ace39c986455cc6e25ddf5c243b8f89c27597745456787ac8874de9acd65'
export const CLANKER_SDK_URL = 'https://github.com/clanker-devco/clanker-sdk'
export const BASE_DOCS_URL = 'https://docs.base.org'

export const STATUS = {
  stage: 'Early stage',
  snapshot: 'December 2026',
  modelsStored: '2',
  piecesWritten: '1,284',
  currentModel: 'Model 02',
  nextModel: 'Model 03',
  models: [
    {
      name: 'Model 01',
      detail: 'Small open-weights model',
      state: 'Stored in full',
      pieces: '412 pieces',
    },
    {
      name: 'Model 02',
      detail: 'Small open-weights model, current',
      state: 'Stored in full',
      pieces: '872 pieces',
    },
    {
      name: 'Model 03',
      detail: 'Larger open-weights model',
      state: 'Planned next',
      pieces: 'Not yet written',
    },
  ],
} as const

export const STATUS_STATS = [
  { label: 'Models stored', value: STATUS.modelsStored },
  { label: 'Pieces written to Base', value: STATUS.piecesWritten },
  { label: 'Current model', value: STATUS.currentModel },
  { label: 'Next planned model', value: STATUS.nextModel },
] as const

export const ONCHAIN_STATS = [
  {
    label: 'Total ORMIC permanently burned',
    value: '18,240,000',
    verified: false,
    note: 'ORMIC sent to the burn address and removed from supply for good.',
  },
  {
    label: 'Models archived on Base',
    value: STATUS.modelsStored,
    verified: false,
    note: `${STATUS.piecesWritten} pieces written, each checked against its fingerprint.`,
  },
  {
    label: 'Agent verification status',
    value: 'Verified',
    verified: true,
    note: 'Each agent reply is checked against the stored weights.',
  },
  {
    label: 'Latest onchain activity',
    value: 'Dec 26',
    verified: false,
    note: 'Model 02 archived in full. 872 pieces written to Base.',
  },
] as const

export const ONCHAIN_TIMELINE = [
  {
    date: 'Dec 26, 2026',
    kind: 'Model archive',
    title: 'Model 02 archived in full',
    body: 'The 872nd and final piece of Model 02 was written to Base, completing the second open model held in permanent storage.',
  },
  {
    date: 'Dec 19, 2026',
    kind: 'Burn',
    title: '6,000,000 ORMIC permanently burned',
    body: 'A scheduled burn sent 6,000,000 ORMIC to the burn address, removing it from the circulating supply.',
  },
  {
    date: 'Dec 12, 2026',
    kind: 'Pieces written',
    title: 'Model 02 passes its halfway mark',
    body: '436 of 872 pieces stored and fingerprint-verified on Base.',
  },
  {
    date: 'Dec 05, 2026',
    kind: 'Burn',
    title: '12,240,000 ORMIC permanently burned',
    body: 'The first burn removed 12,240,000 ORMIC from supply following the token launch.',
  },
  {
    date: 'Dec 01, 2026',
    kind: 'Contract',
    title: '$ORMIC goes live on Base',
    body: 'The token contract was deployed and trading opened on Clanker; the address was published here and on X.',
  },
  {
    date: 'Nov 28, 2026',
    kind: 'Model archive',
    title: 'Model 01 archived in full',
    body: '412 pieces of the first small open-weights model were written to Base.',
  },
] as const

export const ROADMAP = [
  {
    state: 'Now',
    title: 'Small models, stored in full',
    body: 'Two models archived on Base, piece by piece. The agent reads from them in its current, early form.',
  },
  {
    state: 'Next',
    title: 'Larger models',
    body: 'Bigger open weights written in full, with the same fingerprint check on every piece and the same permanence once accepted.',
  },
  {
    state: 'Later',
    title: 'Contract-native agent',
    body: 'A model that runs entirely inside a contract — capable, careful, and inspectable by anyone — alongside large open models loaded from onchain weights.',
  },
] as const

export const AGENT_STEPS = [
  {
    title: 'Connect to Base',
    body: 'Create viem public and wallet clients on Base mainnet and pass them to the Clanker SDK.',
  },
  {
    title: 'Read the manifest',
    body: 'The manifest lists every stored piece of the model the agent should run. Registry addresses are published with the $ORMIC contract address.',
  },
  {
    title: 'Query the agent',
    body: 'Send a prompt through the SDK. The agent loads weights from the pieces the manifest names, so the same weights and the same prompt return the same answer.',
  },
  {
    title: 'Gate it or open it',
    body: 'Token-gate access for $ORMIC holders, or leave the endpoint public and let the community fund the next model.',
  },
] as const

export const AGENT_SNIPPET = `// Ormic agent — Clanker SDK sketch (Base mainnet)
import { Clanker } from 'clanker-sdk/v4'
import { createPublicClient, createWalletClient, http } from 'viem'
import { base } from 'viem/chains'

const publicClient = createPublicClient({
  chain: base,
  transport: http(),
})

const wallet = createWalletClient({
  account,
  chain: base,
  transport: http(),
})

// 1. Read the agent manifest: the stored pieces of each model.
const manifest = await publicClient.readContract({
  address: ORMIC_REGISTRY, // published with $ORMIC
  abi: ormicRegistryAbi,
  functionName: 'manifest',
})

// 2. Hand the manifest to Clanker; it reads only those weights.
const clanker = new Clanker({ wallet, publicClient })

const { address } = await clanker.deploy({
  name: 'Ormic Agent',
  symbol: 'ORMIC',
  tokenAdmin: 0xc975d5c5dA92A4f33E549062a23358cfF2D20dAa,
})

// 3. Same weights, same prompt, same answer. Verify against Base.
console.log('Agent deployed at', address)`

export const PRIVACY_SECTIONS = [
  {
    title: 'What we collect',
    body: 'Ormic does not collect personal data beyond what is publicly available on Base. We do not ask for accounts, names, or email addresses, and you do not need to connect a wallet to read this site.',
  },
  {
    title: 'Onchain activity',
    body: 'All interactions with the agent are onchain and transparent. Anything written to Base is public by design and can be read by anyone, including us, for as long as the chain exists.',
  },
  {
    title: 'Cookies',
    body: 'No cookies are used for tracking, advertising, or profiling. Aggregate, cookieless traffic counts may be used to understand how the site is read; they are never linked to a person.',
  },
  {
    title: 'Weights and records',
    body: 'Weights and records remain publicly verifiable. Every piece stored for the agent can be checked against the model’s fingerprint and read directly from Base.',
  },
  {
    title: 'Questions',
    body: 'For anything related to privacy, reach us on X at @ormicswarm.',
  },
] as const

export const TERMS_SECTIONS = [
  {
    title: 'Use at your own risk',
    body: 'Use of Ormic is at your own risk. The site, the agent, and the contracts are provided as they are, without warranties of any kind, express or implied.',
  },
  {
    title: 'Weights as published',
    body: 'Weights are stored as-is from open models. We did not train them and we do not alter them; we archive the numbers their makers chose to publish.',
  },
  {
    title: 'No guarantee on outputs',
    body: 'Ormic does not guarantee model outputs. Open models can be wrong, incomplete, or unexpected, and nothing the agent says is advice you should rely on.',
  },
  {
    title: 'Permanence',
    body: 'All onchain data is permanent and public. Once written to Base, a piece of a model — or anything else you put onchain — cannot be edited or removed by us or by anyone else.',
  },
  {
    title: 'Independence',
    body: 'Alignment with Anthropic principles is aspirational and not a formal partnership. Ormic is independent and unaffiliated with Anthropic and with Base.',
  },
  {
    title: 'Changes',
    body: 'If these terms change, the updated version will be published on this page.',
  },
] as const

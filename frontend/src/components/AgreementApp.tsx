"use client";

import { useInMemoryStorage } from "@/hooks/useInMemoryStorage";
import { useMetaMaskEthersSigner } from "@/hooks/metamask/useMetaMaskEthersSigner";
import { useAgreement } from "@/hooks/useAgreement";

export const AgreementApp = () => {
  const { storage } = useInMemoryStorage();
  const {
    provider,
    chainId,
    accounts,
    isConnected,
    connect,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner,
    initialMockChains,
    error,
  } = useMetaMaskEthersSigner();

  const agreement = useAgreement({
    storage,
    eip1193Provider: provider,
    chainId,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner,
    initialMockChains,
  });

  const buttonPrimary = "btn-primary";
  const buttonSecondary = "btn-secondary";

  if (!isConnected) {
    if (!provider) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="card max-w-lg w-full text-center space-y-4">
            <h1 className="title">MetaMask not detected</h1>
            <p className="subtitle">Please install MetaMask to continue</p>
            <div className="flex gap-2 justify-center">
              <a className={buttonPrimary} href="https://metamask.io/download/" target="_blank" rel="noreferrer">Install MetaMask</a>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="card max-w-lg w-full text-center space-y-4">
          <h1 className="title">Connect Wallet</h1>
          <p className="subtitle">Please connect MetaMask to continue</p>
          <button type="button" className={buttonPrimary} disabled={false} onClick={connect}>
            <span className="text-lg">Connect MetaMask</span>
          </button>
          {error && (
            <p className="text-sm text-red-300" aria-live="polite">{String(error.message || error)}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="title">On-chain Agreement Signing (FHEVM)</h1>
            <p className="subtitle">Create, sign and query agreements with encrypted fields</p>
          </div>
          <div className="card py-2 px-4 text-sm">
            <span className="text-white/80">Connected</span>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card md:col-span-2">
            <h2 className="font-semibold mb-2">Network</h2>
            <div className="space-y-1 text-sm">
              <p>Chain ID: {chainId}</p>
              <p>Signer: {ethersSigner ? ethersSigner.address : "No signer"}</p>
              <p>Contract: {agreement.contractAddress ?? "Not deployed / not configured"}</p>
            </div>
          </div>
          <div className="card">
            <h2 className="font-semibold mb-2">Sample Data</h2>
            <pre className="whitespace-pre-wrap text-xs opacity-80">{`Agreement Id: 0xa3f1c9b2d4e5f60789ab1c2d3e4f5a6b7c8d9e0f112233445566778899aabbcc
PartyB: 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
Content Hash: 0xd1e2f3a4b5c6d7e890ab12cdef3456789abcdeff00112233445566778899aabb`}</pre>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <h3 className="font-semibold mb-3">Create Agreement</h3>
            <div className="space-y-3">
              <input className="input" placeholder="AgreementId (0x...)" value={agreement.inputs.id} onChange={(e)=>agreement.setInputs({id:e.target.value})} />
              <input className="input" placeholder="PartyB (0x...)" value={agreement.inputs.partyB} onChange={(e)=>agreement.setInputs({partyB:e.target.value})} />
              <input className="input" placeholder="Content Hash (0x...)" value={agreement.inputs.contentHash} onChange={(e)=>agreement.setInputs({contentHash:e.target.value})} />
              <button className={buttonPrimary} disabled={!agreement.canCreate} onClick={agreement.createAgreement}>Create</button>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-3">Sign Agreement</h3>
            <div className="space-y-3">
              <input className="input" placeholder="AgreementId (0x...)" value={agreement.inputs.id} onChange={(e)=>agreement.setInputs({id:e.target.value})} />
              <button className={buttonPrimary} disabled={!agreement.canSign} onClick={agreement.signAgreement}>I agree and sign</button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <h3 className="font-semibold mb-3">Encrypted Counter (example)</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input className="input md:col-span-2" placeholder="AgreementId (0x...)" value={agreement.inputs.id} onChange={(e)=>agreement.setInputs({id:e.target.value})} />
                <input className="input" placeholder="Add value (uint32)" value={agreement.inputs.addValue} onChange={(e)=>agreement.setInputs({addValue:e.target.value})} />
              </div>
              <div className="flex flex-wrap gap-2">
                <button className={buttonSecondary} disabled={!agreement.canAdd} onClick={agreement.addToSecret}>Add</button>
                <button className={buttonSecondary} disabled={!agreement.canRefresh} onClick={agreement.refreshHandle}>Refresh handle</button>
                <button className={buttonSecondary} disabled={!agreement.canDecrypt} onClick={agreement.decryptHandle}>Decrypt</button>
              </div>
              <div className="text-sm space-y-1">
                <p>Handle: {agreement.handle ?? ""}</p>
                <p>Clear: {agreement.isDecrypted ? String(agreement.clear) : "Not decrypted"}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-3">Query Agreement</h3>
            <div className="space-y-3">
              <input className="input" placeholder="AgreementId (0x...)" value={agreement.inputs.id} onChange={(e)=>agreement.setInputs({id:e.target.value})} />
              <button className={buttonPrimary} disabled={!agreement.canQuery} onClick={agreement.queryAgreement}>Query</button>
              {agreement.lastQuery && (
                <div className="mt-2 text-xs">
                  <pre className="whitespace-pre-wrap">{JSON.stringify(agreement.lastQuery, (key, value) => typeof value === "bigint" ? value.toString() : value, 2)}</pre>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="card">
          <p>Message: {agreement.message}</p>
        </section>
      </div>
    </div>
  );
};



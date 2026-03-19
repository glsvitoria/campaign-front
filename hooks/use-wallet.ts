// hooks/useWallet.ts

import { useState } from 'react'
import { ethers } from 'ethers'

export function useWallet() {
	const [account, setAccount] = useState<string | null>(null)
	const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null)
	const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null)

	async function connectWallet() {
		if (typeof window === 'undefined') return

		if (!window.ethereum) {
			alert('Instale o MetaMask')
			return
		}

		const provider = new ethers.BrowserProvider(window.ethereum)

		await provider.send('eth_requestAccounts', [])

		const signer = await provider.getSigner()
		const address = await signer.getAddress()

		setProvider(provider)
		setSigner(signer)
		setAccount(address)
	}

	return {
		account,
		provider,
		signer,
		connectWallet,
	}
}

import { ethers } from 'ethers'
import Campaign from '../contracts/Campaign.json'

const provider = new ethers.JsonRpcProvider(
	`https://sepolia.infura.io/v3/${process.env.NEXT_PUBLIC_INFURA_API_KEY}`,
)

export const getCampaign = (address: string) => {
	return new ethers.Contract(address, Campaign.abi, provider)
}

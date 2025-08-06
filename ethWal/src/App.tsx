import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRef } from "react";
import {createConfig, http, useAccount, useBalance, useConnect, useSendTransaction, WagmiProvider} from "wagmi";
import  {mainnet} from "wagmi/chains";
import { injected, metaMask } from "wagmi/connectors";

const queryClient = new QueryClient()


export const config = createConfig({
  chains: [mainnet],
  connectors: [
    injected(),
    metaMask()
  ],
  transports: {
    [mainnet.id]: http()
  }
})

function App() {
  return(
    <WagmiProvider config={config}>
       <QueryClientProvider client={queryClient}>
        <div className="flex flex-row justify-center items-center gap-5 mt-2">
        <WalletConnector />
        </div>
        <div className="flex justify-center items-center mt-10">
        <ReqEth />
        <GetAddress />
        </div>
      
    </QueryClientProvider>
    </WagmiProvider>

  )
}

function GetAddress() {
  const {address} = useAccount();
  const balance = useBalance({address});
  return(
    <div>
      {address}
      <br />
      {balance.data?.value}
    </div>
  )
}

function WalletConnector() {
  const {connectors, connect} = useConnect();
  return connectors.map((connector) => (
    <button className="bg-neutral-950 text-neutral-50 text-lg border-amber-200 py-2 px-4 rounded-lg" key={connector.uid} onClick={() => connect({connector})}>{connector.name}</button>
  ))
}

function ReqEth(){
  const inputRef = useRef(null);
  const {data:hash, sendTransaction} = useSendTransaction();
  function sendEth() {
    sendTransaction({
      //@ts-ignore
      to: inputRef.current?.value,
      value: 100000000000000000n
    })
  }
  return(
    <div className="flex flex-row mx-auto gap-5">
      <input ref={inputRef} className="border-1 rounded-lg px-5 py-2 border-black shadow-amber-200" type="text" placeholder="enter reciever address" />
      <button onClick={sendEth} className="border-black border-1 px-4 py-2 rounded-lg hover:bg-neutral-950 hover:text-neutral-50 transition duration-300">Send</button>
    </div>
  )
}

export default App;
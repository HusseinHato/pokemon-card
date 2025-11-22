import { createFileRoute } from '@tanstack/react-router';
import PokemonCard from '../components/PokemonCard';

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {

  return (
    <div className='grid grid-cols-1 items-center relative'>
      <div className='grid grid-cols-3'>
        <div className='col-span-2 text-2xl items-start justify-center flex flex-col'>
          <h3>I’m <span className='bg-blue-700 px-2 font-bold '>Hat0</span></h3>
          <p>I am a Full Stack Programmer with Focus on Blockchain Development. I am interested In the DeFi world.</p>
        </div>
        <div className='p-8'>
          <PokemonCard
            foil={`url(./foil/Giratina-Foil.png)`}
            mask={`url(./holo/Giratina-Holo.png)`}
            name='Giratina'
            dataRarity={"rare ultra"}
            image={"./cards/Giratina.png"}
            foilBrightness={0.55}
            dataSupertype={"pokémon"}
          />
        </div>
      </div>
      <div className='text-2xl'>
        My Skills :
      </div>
      <div className='grid grid-cols-3 gap-8 p-8'>
        <PokemonCard
          foil={`url(./foil/Solidity-Foil.png)`}
          mask={`url(./holo/Solidity-Holo.png)`}
          name='Solidity'
          dataRarity={"reverse holo"}
          image={"./cards/Solidity.png"}
          foilBrightness={0.8}
          dataSupertype={"pokémon"}
        />
        <PokemonCard 
          foil={`url(./foil/React-Foil.png)`}
          mask={`url(./holo/React-Holo.png)`}
          name='React'
          dataRarity={"rare holo"}
          image={"./cards/React.png"}
          foilBrightness={0.55}
          dataSupertype={"pokémon"}
        />
        <PokemonCard 
          foil={`url(./foil/Go-Foil.png)`}
          mask={`url(./holo/Go-Holo.png)`}
          name='Go'
          dataRarity={"rare holo trainer"}
          image={"./cards/Go.png"}
          foilBrightness={0.55}
          dataSupertype={"pokémon"}
        />
      </div>
      <div className='text-2xl'>
        Other skills: SQL, REST API, React Ecosystem (React Query, Tanstack Router, Vite, etc), Python, Machine Learning, PHP, Angular, and Many More...
      </div>
    </div>
  )
}
import Wizard from '../components/Wizard';

export default function Home() {
  return (
    <main className="container">
      <div className="hero-text">
        <h1>DoctoCars/SOSMeca</h1>
        <p>Gagnez du temps, trouvez votre réparateur automobile à domicile en quelques clics.</p>
      </div>
      <Wizard />
    </main>
  )
}

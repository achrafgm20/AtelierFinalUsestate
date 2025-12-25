import './Header.css'
import logo from '../../img/react-core-concepts.png'
export default function Header() {
  return (
    <header>
      <img src={logo} alt="React Core Concepts" />
      <h1>React Core Concepts</h1>
      <p>fundamental React concepts you will need for almost any app are going to build!</p>
    </header>
  )
}

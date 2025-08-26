import { useState } from 'react';
import clsx from 'clsx';
import './App.css';
import { Languages } from './Languages';
import {Words} from './Words';

function App()
{
  function generateRandom()
  {
  const ind = Math.floor(Math.random()*Words.length)
  return Words[ind];
  }

  const [currentWord , setCurrentWord] = useState(generateRandom())
  
  const [guessed,setGuessed] = useState([])

  const wrongGuessed = guessed.filter(letter => !currentWord.includes(letter)).length

  const alphabet = "abcdefghijklmnopqrstuvwxyz"
  const gameLost = wrongGuessed >= 8
  const gameWon = currentWord.split("").every(letter => guessed.includes(letter))
  const gameOver = gameLost||gameWon
  const langElements = Languages.map((lang,index) => {
    const isLanguageLost = index < wrongGuessed
    const styles = {
      backgroundColor : lang.backgroundColor,
      color: lang.color
    }
    return (
    <span className={`chip ${isLanguageLost ? "lost" : ""}`} key={lang.name} style={styles}>{lang.name}</span>)
})

const letterElements = currentWord.split("").map((letter,index) => {
  const canDisplay = guessed.includes(letter)||gameOver
  return (<span key={index}>{ canDisplay? letter.toUpperCase() : " "}</span>)
}) 

const keyboardElements = alphabet.split("").map(letter => {
  const isGuessed = guessed.includes(letter)
  const isCorrect = isGuessed && currentWord.includes(letter)
  const isWrong = isGuessed && !currentWord.includes(letter)
  const classname = clsx({
    correct : isCorrect,
    wrong : isWrong
  })
  const display = gameOver||guessed.includes(letter)
  return(<button className={classname} disabled={display}onClick={() => addGuessed(letter)}>{letter.toUpperCase()}</button>)})


  function addGuessed(letter)
  {
    setGuessed(prev => prev.includes(letter)?prev:[...prev,letter])
  }

  function resetGame()
  {
    setCurrentWord(generateRandom())
    setGuessed([])
  }

   const gameClass = clsx("game-status", {won:gameWon, lost:gameLost} )

  return (
    <main>
      <header>
        <h1>Assembly: Endgame</h1>
        <p>Guess the word within 8 attempts to keep the programming world safe from Assembly!</p>
      </header>
      <div className={gameClass}>
            {gameOver? (
              gameWon?(
                <h3>You Win!</h3>
              ):(
                <h3>Try again!</h3>
              )
            ):(null)}
      </div>

      <section className="lang">
          {langElements}
      </section>

      <section className="word">{letterElements}</section>
      <section className="keyboard" >{keyboardElements}</section>
      <button className='new' onClick={resetGame}>New Game</button>
    </main>
  )
}
export default App; 
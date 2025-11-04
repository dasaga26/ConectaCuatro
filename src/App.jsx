import { useState } from 'react';

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(col) {
    if (calculateWinner(squares)) {
      return;
    }
    
    // Buscar la fila más baja disponible en la columna
    let row = -1;
    for (let r = 5; r >= 0; r--) {
      if (!squares[r * 7 + col]) {
        row = r;
        break;
      }
    }
    
    if (row === -1) return; 
    
    const i = row * 7 + col;
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Ganador: ' + winner;
  } else {
    status = 'Siguiente jugador: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
      </div>
      <div className="board-row">
        <Square value={squares[7]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[9]} onSquareClick={() => handleClick(2)} />
        <Square value={squares[10]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[11]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[12]} onSquareClick={() => handleClick(5)} />
        <Square value={squares[13]} onSquareClick={() => handleClick(6)} />
      </div>
      <div className="board-row">
        <Square value={squares[14]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[15]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[16]} onSquareClick={() => handleClick(2)} />
        <Square value={squares[17]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[18]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[19]} onSquareClick={() => handleClick(5)} />
        <Square value={squares[20]} onSquareClick={() => handleClick(6)} />
      </div>
      <div className="board-row">
        <Square value={squares[21]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[22]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[23]} onSquareClick={() => handleClick(2)} />
        <Square value={squares[24]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[25]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[26]} onSquareClick={() => handleClick(5)} />
        <Square value={squares[27]} onSquareClick={() => handleClick(6)} />
      </div>
      <div className="board-row">
        <Square value={squares[28]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[29]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[30]} onSquareClick={() => handleClick(2)} />
        <Square value={squares[31]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[32]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[33]} onSquareClick={() => handleClick(5)} />
        <Square value={squares[34]} onSquareClick={() => handleClick(6)} />
      </div>
      <div className="board-row">
        <Square value={squares[35]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[36]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[37]} onSquareClick={() => handleClick(2)} />
        <Square value={squares[38]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[39]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[40]} onSquareClick={() => handleClick(5)} />
        <Square value={squares[41]} onSquareClick={() => handleClick(6)} />
      </div>
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(42).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function handleRestart() {
    setHistory([Array(42).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Ir hacia la jugada #' + move;
    } else {
      description = 'Ir al inicio del juego';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        <button className="restart-button" onClick={handleRestart}>
          Reiniciar Juego
        </button>
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  // Horizontal
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      const i = row * 7 + col;
      if (squares[i] && squares[i] === squares[i + 1] && squares[i] === squares[i + 2] && squares[i] === squares[i + 3]) {
        return squares[i];
      }
    }
  }
  
  // Vertical
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 7; col++) {
      const i = row * 7 + col;
      if (squares[i] && squares[i] === squares[i + 7] && squares[i] === squares[i + 14] && squares[i] === squares[i + 21]) {
        return squares[i];
      }
    }
  }
  
  // Diagonal \
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const i = row * 7 + col;
      if (squares[i] && squares[i] === squares[i + 8] && squares[i] === squares[i + 16] && squares[i] === squares[i + 24]) {
        return squares[i];
      }
    }
  }
  
  // Diagonal /
  for (let row = 0; row < 3; row++) {
    for (let col = 3; col < 7; col++) {
      const i = row * 7 + col;
      if (squares[i] && squares[i] === squares[i + 6] && squares[i] === squares[i + 12] && squares[i] === squares[i + 18]) {
        return squares[i];
      }
    }
  }
  
  return null;
}

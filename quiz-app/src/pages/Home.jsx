export default function Home(){
    return (
    <div class="Home">
        <div>Welcome to trivia Quiz, Fill out the information bellow and begin the quiz</div>
        <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="number-qs">Number of questions</label>
        <input
          type="number"
          id="number-qs"
          name="number"
          min="1"
          max="50"
          required
        />
        <button type="submit">Start</button>
      </form>
    
    </div> )
}

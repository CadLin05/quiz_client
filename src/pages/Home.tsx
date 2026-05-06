//import "../styles/MainStyle.css";

const Home = () => {
  return (
    <>
      <div>
        <h1>Home</h1>
        <p>Select a page</p>

        <div style={{ padding: '10px'}}>
        
          <a href="/login">
            Login
          </a>
          <br/>
          <br/>
          <a href="/register">
            Register
          </a>
        </div>
      </div>
    </>
  );
};

export default Home;
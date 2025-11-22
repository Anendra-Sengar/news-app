// import logo from './logo.svg';
import './App.css';


// import React, { Component } from 'react'
import React, { useState } from 'react'
import Navbar from './component/Navbar';
import News  from './component/News';
import Footer from './component/Footer';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';

// export default class App extends Component {
  const App = () =>
  {
  const pageSize=20;
  // apikey= "6988edf367df44f0a4f9957b9baff254"
  // apikey= "d46cd8f7e7c4428782027bc61e8f97a8"
  const apikey= process.env.REACT_APP_NEWS_API_ANENDRA;

const [progress, setProgress] = useState(0)
  // state ={
  //   progress:0
  // }

  // setProgress =(progress)=>
  // {
  //   this.setState({progress:progress})
  // }

 
 
  // render() {
   
    return (
      <>
      <BrowserRouter>
      <Navbar/>
      {/* <LoadingBar
        height={3}
        color='#f11946'
        progress={this.state.progress}
        // onLoaderFinished={() => setProgress(0)}
      /> */}
      <LoadingBar
        height={3}
        color='#f11946'
        progress={progress}
        // onLoaderFinished={() => setProgress(0)}
      />
      <Routes>
      <Route exact path="/" element={<News setProgress={setProgress} apiKey={apikey} key={"business"} pageSize={pageSize} news={"in"} category={"business"}/>} />
      <Route exact path="entertainment" element={<News setProgress={setProgress} apiKey={apikey} key={"entertainment"} pageSize={pageSize} news={"in"} category={"entertainment"}/>} />
      <Route exact path="general" element={<News setProgress={setProgress} apiKey={apikey} key={"entertainment"} pageSize={pageSize} news={"in"} category={"general"}/>} />
      <Route exact path="health" element={<News setProgress={setProgress} apiKey={apikey} key={"general"} pageSize={pageSize} news={"in"} category={"health"}/>} />
      <Route exact path="science" element={<News setProgress={setProgress} apiKey={apikey} key={"science"} pageSize={pageSize} news={"in"} category={"science"}/>} />
      <Route exact path="sports" element={<News setProgress={setProgress} apiKey={apikey} key={"sport"} pageSize={pageSize} news={"in"} category={"sport"}/>} />
      <Route exact path="technology" element={<News setProgress={setProgress} apiKey={apikey} key={"technology"} pageSize={pageSize} news={"in"} category={"technology"}/>} />
      </Routes>
      {/* <Routes>
      <Route exact path="/" element={<News setProgress={this.setProgress} apiKey={this.apikey} key={"business"} pageSize={this.pageSize} news={"in"} category={"business"}/>} />
      <Route exact path="entertainment" element={<News setProgress={this.setProgress} apiKey={this.apikey} key={"entertainment"} pageSize={this.pageSize} news={"in"} category={"entertainment"}/>} />
      <Route exact path="general" element={<News setProgress={this.setProgress} apiKey={this.apikey} key={"entertainment"} pageSize={this.pageSize} news={"in"} category={"general"}/>} />
      <Route exact path="health" element={<News setProgress={this.setProgress} apiKey={this.apikey} key={"general"} pageSize={this.pageSize} news={"in"} category={"health"}/>} />
      <Route exact path="science" element={<News setProgress={this.setProgress} apiKey={this.apikey} key={"science"} pageSize={this.pageSize} news={"in"} category={"science"}/>} />
      <Route exact path="sports" element={<News setProgress={this.setProgress} apiKey={this.apikey} key={"sport"} pageSize={this.pageSize} news={"in"} category={"sport"}/>} />
      <Route exact path="technology" element={<News setProgress={this.setProgress} apiKey={this.apikey} key={"technology"} pageSize={this.pageSize} news={"in"} category={"technology"}/>} />
      </Routes> */}
      
      <Footer/>
      </BrowserRouter>
      </>
    )
  }
export default App

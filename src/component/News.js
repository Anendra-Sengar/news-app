// import React, { Component } from "react";
import React, { useEffect, useState } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from 'prop-types';
import InfiniteScroll from "react-infinite-scroll-component";

// export default class News extends Component {
const News = (props) => {
  // in function based component we write this after end of component 
  // const News=(props)=>{
  // News.defaultProps = {
  //   country : 'in',
  //   pageSize : 20,
  //   category : 'general'
  // }

  // News.PropsTypes = { 
  //     country : PropTypes.string,
  //     pageSize: PropTypes.number,
  //     category : PropTypes.string

  // }
  // articles = [
  //   {
  //     "source": {
  //         "id": "engadget",
  //         "name": "Engadget"
  //     },
  //     "author": "Billy Steele",
  //     "title": "Bose's QuietComfort Earbuds II automatically customize sound and ANC",
  //     "description": "Apple wasn't the only company with new true wireless earbuds to debut today. Bose also has a new model on the way, the QuietComfort Earbuds II. As the name suggests, this set is an update to the first QC earbuds the company debuted in props.pageSizethis.props.pageSize. This time around, …",
  //     "url": "https://www.engadget.com/bose-quiet-comfort-earbuds-2-announced-price-specs-001640277.html",
  //     "urlToImage": "https://s.yimg.com/os/creatr-uploaded-images/props.pageSize22-09/c1c4fdf0-2f08-11ed-95df-7f14c443a898",
  //     "publishedAt": "props.pageSize22-09-08T00:16:40Z",
  //     "content": "Apple wasn't the only company with new true wireless earbuds to debut today. Bose also has a new model on the way, the QuietComfort Earbuds II. As the name suggests, this set is an update to the firs… [+2886 chars]"
  // },
  // {
  //     "source": {
  //         "id": "the-verge",
  //         "name": "The Verge"
  //     },
  //     "author": "Emma Roth",
  //     "title": "Tim Cook says ‘buy your mom an iPhone’ if you want to end green bubbles",
  //     "description": "Apple CEO Tim Cook addressed the question of iMessage and how it doesn’t work well with Android phones, saying his users aren’t asking for Apple to support RCS, and recommended buying an iPhone.",
  //     "url": "https://www.theverge.com/props.pageSize22/9/7/23342243/tim-cook-apple-rcs-imessage-android-iphone-compatibility",
  //     "urlToImage": "https://cdn.vox-cdn.com/thumbor/dOK2K9KanhincVTDGL2ChcSr9vg=/0x286:4000x2380/fit-in/1this.props.pageSize0x630/cdn.vox-cdn.com/uploads/chorus_asset/file/24004326/1421759572.jpg",
  //     "publishedAt": "props.pageSize22-09-08T03:48:07Z",
  //     "content": "Asked about RCS support in iMessage, Apples CEO said his users arent asking for it\r\nGetty Images for Vox Media\r\nApple CEO Tim Cook dismissed the idea of adopting RCS messaging to put an end to the gr… [+1453 chars]"
  // },
  // ];

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  // in funtion base component we use usestate for state
  // constructor(props) {
  //   super(props);
  //   console.log("i am constructer");
  //   this.state={
  //     // articles : this.articles,
  //     articles : [],
  //     loading : false,
  //     page: 1,
  //     totalResults:0,

  //   }
  //   document.title= `${this.capitalizeFirstLetter( props.category)} : PublicNews`;
  // }
  const [articles, setarticles] = useState([]);
  const [loading, setloading] = useState(true);
  const [page, setpage] = useState(1);
  const [totalResults, settotalResults] = useState(0);
  const [topbutton, settopbutton] = useState(false);




  // in function base component we do some changes
  // UpdateNews= async()=>
  // {
  //   props.setProgress(10);
  //   const url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${this.state.page}&pagesize=${props.pageSize}`
  //   this.setState({loading:true});
  //   let data  =await fetch(url);
  //   props.setProgress(40);
  //   let parsedata= await data.json()
  //   props.setProgress(70);
  //   console.log(parsedata);

  //   this.setState({
  //     articles : parsedata.articles,
  //     totalResults: parsedata.totalResults,
  //     loading:false,
  //     topbutton:true
  //   })
  //   props.setProgress(100);
  // }

  // we change props to props for funtion base component 
  const UpdateNews = async () => {
    // in functional component use replce this.state.page to page 
    props.setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pagesize=${props.pageSize}`;
    https://newsapi.org/v2/top-headlines?country=us&apiKey=API_KEY
    // this.setState({loading:true});
    setloading(true);
    let data = await fetch(url);
    props.setProgress(40);
    let parsedata = await data.json();
    props.setProgress(70);
    console.log(parsedata);

    setarticles(parsedata.articles)
    settotalResults(parsedata.totalResults)
    setloading(false)
    settopbutton(false)
    // setloading(true)
    // in functional component we use usesate and change with set and state name 
    // this.setState({
    //   articles : parsedata.articles,
    //   totalResults: parsedata.totalResults,
    //   loading:false,
    //   topbutton:true
    // })
    props.setProgress(100);
  }

  useEffect(() => {
    document.title = `${capitalizeFirstLetter(props.category)} - NewsMonkey`;
    UpdateNews()
  }
    // eslint-disable-next-line
    , [])



  // in place of didmount we use useEffect 
  // async componentDidMount()
  // {
  // let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=1&pagesize=${props.pageSize}`
  // this.setState({loading:true});
  // let data  =await fetch(url);
  // let parsedata= await data.json()
  // console.log(parsedata);

  // this.setState({articles : parsedata.articles,
  //   totalResults: parsedata.totalResults,
  //   loading:false
  // })
  //   this.UpdateNews();
  // }

  const fetchMoreData = async () => {
    // in functional component use replce this.state.page to page 
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page + 1}&pagesize=${props.pageSize}`

    setpage(page + 1)
    // this.setState({
    //   page:this.state.page+1
    // });

    setloading(true)
    // this.setState({loading:true});
    let data = await fetch(url);
    let parsedata = await data.json()
    console.log(parsedata);


    setarticles(articles.concat(parsedata.articles))
    settotalResults(parsedata.totalResults)
    setloading(false)
    settopbutton(true)
    // this.setState({
    //   articles : this.state.articles.concat(parsedata.articles) ,
    //   totalResults: parsedata.totalResults,
    //   loading:false,
    //   topbutton:false
    // })
  }

  // const handlePreviusClick =async()=>
  // {
  // let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${this.state.page-1}&pagesize=${props.pageSize}`;
  // this.setState({loading:true});
  // let data  =await fetch(url);
  // let parsedata= await data.json()

  // this.setState({
  //   page : this.state.page -1,
  //   articles : parsedata.articles,
  //   loading:false
  // setpage(page-1)
  // })
  // this.setState({
  //   page:this.state.page-1
  // });


  // UpdateNews();
  // this.UpdateNews();
  // }


  // const handleNextClick=async()=>
  // {
  // if(this.state.page + 1 > Math.ceil(this.state.totalResults/props.pageSize))
  // {

  // }
  // else
  // {


  // let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${this.state.page+1}&pagesize=${props.pageSize}`;
  // this.setState({loading:true});
  // let data  =await fetch(url);
  // let parsedata= await data.json()
  // // this.setState({loading:false});
  // this.setState({
  //   page : this.state.page + 1,
  //   articles : parsedata.articles,
  //   loading:false
  // })}

  // setpage(page+1)
  // this.setState({
  //   page:this.state.page+1
  // });


  // UpdateNews();
  // this.UpdateNews();
  // }
  // render() {
  return (
    <>
      <section id="top" style={{ marginTop: "100px" }}>
        <h2 className="text-center" style={{ textTransform: "capitalize" }}>PublicNews Top {props.category} Headline<hr /></h2>

        {/* top button  */}
        {/* {!this.state.topbutton&&<a href="#top" className="btn btn-primary btn-md" 
          style={{position:"fixed",bottom:"30px",right:"20px",width:"45px",height:"45px",border:"3px solid red",zIndex:"1",borderRadius:"100%",fontSize:"25px",display:"flex",justifyContent:"center",placeItems:"center"}}>
            <i className="fa fa-angle-double-up" aria-hidden="true"></i></a>} */}
        {topbutton && <a href="#top" className="btn btn-primary btn-md"
          style={{ position: "fixed", bottom: "30px", right: "20px", width: "45px", height: "45px", border: "3px solid red", zIndex: "1", borderRadius: "100%", fontSize: "25px", display: "flex", justifyContent: "center", placeItems: "center" }}>
          <i className="fa fa-angle-double-up" aria-hidden="true"></i></a>}
        {/* top button  */}

        {/* {this.state.loading && <Spinner/>} */}
        {loading && <Spinner />}

        {/* infinte scroll using npm i react-infinite-scroll-component */}
        {/* <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner/>}
        >   */}
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<Spinner />}
        >
          <div className="container my-3">
            <div className="row">
              {/* {loading?<Spinner/>:" "} */}
              {
                // !this.state.loading && 
                // this.state.articles.map((element)=>{
                articles.map((element) => {
                  return (

                    <div className=" col-md-4" key={element.url}>

                      <NewsItem
                        // title={element.title?element.title.slice(0,44):""} 
                        title={element.title}
                        // description={element.description?element.description.slice(0,88):""}
                        description={element.description}
                        imgUrl={!element.urlToImage ? "https://t3.ftcdn.net/jpg/02/70/83/62/360_F_270836296_qWwdGKZ4BrpNMGf6xr3K6OOt1T1JW9MD.jpg" : element.urlToImage}
                        newsUrl={element.url}
                        author={element.author}
                        date={element.publishedAt}
                        source={element.source.name}
                      />

                    </div>

                  );
                })}


            </div>
          </div>
        </InfiniteScroll>
        {/* infinte scroll using npm i react-infinite-scroll-component */}

      </section>
      {/* <div className="container d-flex justify-content-between">
          <button type="button" disabled={this.state.page<=1} className="btn btn-dark" onClick={this.handlePreviusClick}>&larr; Previous</button>
          <button type="button" disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/props.pageSize)} className="btn btn-dark" onClick={this.handleNextClick}>Next &rarr;</button>
          </div> */}

    </>
  );
}
// }
// in functon base component we dont use News.in replace we use function name 

News.defaultProps = {
  country: 'in',
  pageSize: 20,
  category: 'general'
}

News.PropsTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string

}
export default News

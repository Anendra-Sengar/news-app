// import React, { Component } from "react";
import React from "react";

// export class NewsItem extends Component {
  const NewsItem = (props) =>
  {
  // render() {
    // let { title, description, imgUrl, newsUrl, author, date, source } =this.props;
    let { title, description, imgUrl, newsUrl, author, date, source } =props;
    return (
      <>
        <div className="my-3">
          <div className="card"> 
          <div className="" style={{display:"flex",justifyContent:"flex-end",position:"absolute",right:"0",top:"0"}}>
          <span className="badge rounded-pill bg-danger">
                {source}
              </span>
</div>
            <img
              src={imgUrl}
              className="card-img-top"
              alt="Loding..."
              style={{ height: "200px" }}
            />
            <div className="card-body">
              <h5 className="card-title">{title}</h5>
              <p className="card-text">{description}</p>
              <p className="card-text">
                <small className="text-muted">
                  by {!author ? "unknown" : author} on{" "}
                  {new Date(date).toGMTString()}
                </small>
              </p>
              <a
                rel="noreferrer"
                href={newsUrl}
                target="_blank"
                className="btn btn-sm btn-primary"
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }
// }

export default NewsItem;

import React, { useState, useEffect } from "react";
import axios from"axios";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] =useState(true);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [collectionError, setCollectionError] = useState("");
  useEffect(() => {
    function handleResize(){
      setScreenWidth(window.innerWidth);
    }
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  useEffect(() => {
    async function fetchCollections() {
    try {
      const { data } = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections"
      );


      setCollections(data);
      } catch (error) {
      console.error(error);
      setCollectionError("Unable to load collections. Plaese try again.");
    } finally {
      setLoading(false);
    }
    }
    fetchCollections();
  }, []);
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 
       screenWidth <= 480 ? 1 :
       screenWidth <= 768 ? 2 :
       screenWidth <= 1024 ? 3 : 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          {collectionError ? (
            <p className="text-center" role="alert">
              {collectionError}
              </p>
             ) : loading ? (
            <div className="collection-skeleton-grid">
              {Array.from({ length: settings.slidesToShow }, (_, index) => (
                <div className="collection-skeleton-card" key={index}>
                  <div className="skeleton-image"></div>
                  <div className="skeleton-avatar"></div>
                  <div className="skeleton-title"></div>
                  <div className="skeleton-code"></div>
                </div>
              ))}
              </div>
          ) : (
          <Slider {...settings}>
          {collections.map((collection) => (
            <div className="collection-slide" key={collection.id}>
              <div className="nft_coll">
                <div className="nft_wrap">
                  <Link to={`/item-details/${collection.nftId}`}>
                    <img src={collection.nftImage} className="lazy img-fluid" alt={collection.title} />
                  </Link>
                </div>
                <div className="nft_coll_pp">
                  <Link to={`/author/${collection.authorId}`}>
                    <img className="lazy pp-coll" src={collection.authorImage} alt="" />
                  </Link>
                  <i className="fa fa-check"></i>
                </div>
                <div className="nft_coll_info">
                  <Link to="/explore">
                    <h4>{collection.title}</h4>
                  </Link>
                  <span>ERC-{collection.code}</span>
                </div>
              </div>
            </div>
          ))}
          </Slider>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;

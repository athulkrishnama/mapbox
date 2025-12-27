import { SearchBox } from "@mapbox/search-js-react";
import "./App.css";
import { useState } from "react";

function App() {
  const [city, setCity] = useState<any>();
  const [postCode, setPostCode] = useState<any>();
  const [address, setAddress] = useState<any>();
  const [poi, setPoi] = useState<any>();
  const [district, setDistrict] = useState<any>();
  const [country, setCountry] = useState<any>();

  return (
    <div className="container">
      <h1>Mapbox Search Demo</h1>
      <p className="subtitle">Explore different search types with Mapbox Search JS</p>
      
      <div className="grid">
        {/* City Search */}
        <div className="card">
          <h3>City Prediction</h3>
          <SearchBox
            accessToken={import.meta.env.VITE_ACCESS_TOKEN}
            options={{ country: "IN", types: "city" }}
            onRetrieve={(res) =>
              setCity(res.features[0].properties)
            }
          />
          {city && (
            <div className="result">
              <strong>Selected City:</strong> {city.name}
              <br/>
              <small>{JSON.stringify(city.coordinates)}</small>
            </div>
          )}
        </div>

        {/* Postcode Search */}
        <div className="card">
          <h3>PostCode Prediction</h3>
          <SearchBox
            accessToken={import.meta.env.VITE_ACCESS_TOKEN}
            options={{ country: "IN", types: "postcode" }}
            onRetrieve={(res) =>
              setPostCode(res.features[0].properties)
            }
          />
          {postCode && (
            <div className="result">
              <strong>Selected Postcode:</strong> {postCode.name}
            </div>
          )}
        </div>

        {/* Address Search */}
        <div className="card">
          <h3>Address Prediction</h3>
          <SearchBox
             accessToken={import.meta.env.VITE_ACCESS_TOKEN}
             options={{ country: "IN", types: "address" }}
             onRetrieve={(res) => setAddress(res.features[0].properties)}
          />
          {address && (
            <div className="result">
              <strong>Address:</strong> {address.full_address}
            </div>
          )}
        </div>

        {/* POI Search */}
        <div className="card">
          <h3>POI Prediction</h3>
          <SearchBox
             accessToken={import.meta.env.VITE_ACCESS_TOKEN}
             options={{ country: "IN", types: "poi" }}
             onRetrieve={(res) => setPoi(res.features[0].properties)}
          />
          {poi && (
            <div className="result">
              <strong>Place:</strong> {poi.name}
              <br/>
              <small>{poi.address}</small>
            </div>
          )}
        </div>

        {/* District Search */}
        <div className="card">
           <h3>District Prediction</h3>
           <SearchBox
             accessToken={import.meta.env.VITE_ACCESS_TOKEN}
             options={{ country: "IN", types: "district" }}
             onRetrieve={(res) => setDistrict(res.features[0].properties)}
           />
           {district && (
             <div className="result">
               <strong>District:</strong> {district.name}
             </div>
           )}
        </div>

        {/* Country Search */}
        <div className="card">
           <h3>Country Prediction</h3>
           <SearchBox
             accessToken={import.meta.env.VITE_ACCESS_TOKEN}
             options={{ types: "country" }}
             onRetrieve={(res) => setCountry(res.features[0].properties)}
           />
           {country && (
             <div className="result">
               <strong>Country:</strong> {country.name}
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

export default App;

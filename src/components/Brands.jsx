const Brands = () => {
  const brands = ["NIKE", "APPLE", "PORSCHE", "ADOBE", "SONY", "RED BULL", "ROLEX", "DJI"];
  
  return (
    <div className="brands-section">
      <div className="brands-track">
        {[...brands, ...brands, ...brands].map((brand, index) => (
          <div key={index} className="brand-logo">
            {brand}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;

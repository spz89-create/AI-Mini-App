function ProfileCard({ image, name, age }) {
  return (
    <div
      style={{
        width: "250px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />

      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

export default ProfileCard;
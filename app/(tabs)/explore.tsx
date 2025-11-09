import React from "react";
import { ScrollView } from "react-native";

const Explore = () => {
  const destinations = [
    {
      name: "ภูเก็ต",
      country: "ประเทศไทย",
      price: "฿2,500",
      image:
        "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=400&h=300&fit=crop",
    },
    {
      name: "เชียงใหม่",
      country: "ประเทศไทย",
      price: "฿1,800",
      image:
        "https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?w=400&h=300&fit=crop",
    },
    {
      name: "โตเกียว",
      country: "ประเทศญี่ปุ่น",
      price: "฿15,900",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop",
    },
    {
      name: "โซล",
      country: "ประเทศเกาหลีใต้",
      price: "฿12,500",
      image:
        "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=400&h=300&fit=crop",
    },
    {
      name: "ปารีส",
      country: "ประเทศฝรั่งเศส",
      price: "฿25,900",
      image:
        "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400&h=300&fit=crop",
    },
    {
      name: "บาหลี",
      country: "ประเทศอินโดนีเซีย",
      price: "฿8,900",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop",
    },
  ];

  return (
    <>
      <ScrollView>
        <div style={styles.container}>
          {/* Header */}
          <div style={styles.header}>
            <h1 style={styles.title}>TravelGo</h1>
            <p style={styles.subtitle}>จองตั๋วท่องเที่ยวทั่วโลก</p>
          </div>

          {/* Search Box */}
          <div style={styles.searchBox}>
            <input style={styles.input} placeholder="ต้นทาง" />
            <input style={styles.input} placeholder="ปลายทาง" />
            <input
              style={styles.input}
              placeholder="วันที่เดินทาง"
              type="date"
            />
            <button style={styles.button}>
              <span style={styles.buttonText}>ค้นหา</span>
            </button>
          </div>

          {/* Recommend Section */}
          <div style={styles.recommend}>
            <h2 style={styles.sectionTitle}>แนะนำสถานที่ยอดนิยม</h2>
            <div style={styles.cardGrid}>
              {destinations.map((place, index) => (
                <div key={index} style={styles.card}>
                  <div style={styles.imageWrapper}>
                    <img
                      src={place.image}
                      alt={place.name}
                      style={styles.cardImage}
                    />
                  </div>
                  <div style={styles.cardContent}>
                    <h3 style={styles.cardTitle}>{place.name}</h3>
                    <p style={styles.cardCountry}>{place.country}</p>
                    <div style={styles.cardFooter}>
                      <span style={styles.price}>เริ่มต้น {place.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollView>
    </>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  header: {
    marginTop: "40px",
    marginBottom: "30px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#000",
    letterSpacing: "-0.5px",
    margin: "0",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginTop: "4px",
    margin: "4px 0 0 0",
  },
  searchBox: {
    marginBottom: "50px",
  },
  input: {
    width: "100%",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    padding: "14px",
    marginBottom: "12px",
    fontSize: "15px",
    backgroundColor: "#fafafa",
    boxSizing: "border-box",
    outline: "none",
  },
  button: {
    width: "100%",
    backgroundColor: "#000",
    borderRadius: "6px",
    padding: "14px",
    border: "none",
    marginTop: "4px",
    cursor: "pointer",
  },
  buttonText: {
    color: "#fff",
    fontSize: "15px",
    letterSpacing: "0.3px",
    fontWeight: "500",
  },
  recommend: {
    marginTop: "10px",
  },
  sectionTitle: {
    fontSize: "18px",
    color: "#000",
    marginBottom: "20px",
    letterSpacing: "-0.3px",
    fontWeight: "600",
    margin: "0 0 20px 0",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid #e8e8e8",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  imageWrapper: {
    width: "100%",
    height: "200px",
    overflow: "hidden",
    backgroundColor: "#f5f5f5",
  },
  cardImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  cardContent: {
    padding: "16px",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#000",
    margin: "0 0 4px 0",
  },
  cardCountry: {
    fontSize: "13px",
    color: "#666",
    margin: "0 0 12px 0",
  },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "8px",
  },
  price: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#000",
  },
};

export default Explore;

import { useState } from "react";
import FoodCard from "./components/FoodCard";

const foods = [
  {
    id: 1,
    name: "滷肉飯",
    category: "北部",
    description: "白飯淋上鹹香濃郁的滷肉燥，是台灣最具代表性的國民美食。"
  },
  {
    id: 2,
    name: "大腸包小腸",
    category: "北部",
    description: "用炭烤糯米腸夾住多汁的台式香腸，搭配蒜片與酸菜風味十足。"
  },
  {
    id: 3,
    name: "彰化肉圓",
    category: "中部",
    description: "Q彈的外皮包裹著飽滿的豬肉與筍丁，淋上特製甜鹹醬汁。"
  },
  {
    id: 4,
    name: "太陽餅",
    category: "中部",
    description: "外皮酥脆多層次，內餡是香甜不膩的麥芽糖，為台中經典伴手禮。"
  },
  {
    id: 5,
    name: "牛肉湯",
    category: "南部",
    description: "將滾燙的清甜高湯直接沖入新鮮溫體牛肉片，肉質鮮嫩無比。"
  },
  {
    id: 6,
    name: "擔仔麵",
    category: "南部",
    description: "油麵搭配特製肉燥、鮮蝦與蒜泥，湯頭鮮美且份量精緻。"
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("全部");

  const filteredFoods =
    selectedCategory === "全部"
      ? foods
      : foods.filter((food) => food.category === selectedCategory);

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>台灣小吃介紹</h1>

      <div style={{ marginBottom: "12px" }}>
        <button
          onClick={() => setSelectedCategory("全部")}
          style={{ marginRight: "8px", padding: "8px 12px" }}
        >
          {selectedCategory === "全部" ? "✔ 全部" : "全部"}
        </button>

        <button
          onClick={() => setSelectedCategory("北部")}
          style={{ marginRight: "8px", padding: "8px 12px" }}
        >
          {selectedCategory === "北部" ? "✔ 北部" : "北部"}
        </button>

        <button
          onClick={() => setSelectedCategory("中部")}
          style={{ marginRight: "8px", padding: "8px 12px" }}
        >
          {selectedCategory === "中部" ? "✔ 中部" : "中部"}
        </button>

        <button
          onClick={() => setSelectedCategory("南部")}
          style={{ padding: "8px 12px" }}
        >
          {selectedCategory === "南部" ? "✔ 南部" : "南部"}
        </button>
      </div>

      {/* 1. 顯示目前有幾項 */}
      <p style={{ marginBottom: "16px", color: "#555" }}>
        共 {filteredFoods.length} 項
      </p>

      {/* 2. 沒有資料時顯示提示，有資料時才跑 map */}
      {filteredFoods.length === 0 ? (
        <p>目前沒有資料</p>
      ) : (
        filteredFoods.map((food) => (
          <FoodCard
            key={food.id}
            name={food.name}
            category={food.category}
            description={food.description}
          />
        ))
      )}
    </div>
  );
}

export default App;
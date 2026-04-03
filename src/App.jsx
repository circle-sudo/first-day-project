function App() {

  // 변수 선언
  var message = "Hello";
  let nodeVersion = 18;
  const minVersion = 18;

  // 조건문
  if (nodeVersion >= minVersion) {
    console.log("Node.js 버전 OK 👍");
  } else {
    console.log("Node.js 버전이 낮습니다 👎");
  }

  return (
    <div>
      <h1>{message}, Node.js & Vite!</h1>
    </div>
  );
}

export default App;
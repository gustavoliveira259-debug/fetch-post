export default function App(){
  const addUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/users", {
        method : "POST",
        headers :{"Content-Type" : "application/json"},
        body : JSON.stringify({"nome":"Andre Carlos Simões", "email":"simoes@gmail.com"})
      });
      const data = await response.json();
      console.log("Usuario criado!!", data);

    } catch (error) {
      console.error("ERROR: ao adicionar", error);
    }
  }

  return(
      <button onClick={addUser}>Adicionar</button>
  )
}
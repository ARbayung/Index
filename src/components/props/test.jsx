export default function Test({ project }) {
  const Data = project[0].sinclairlondon; // or whatever key exists
  console.log(Data);

  return (
    <div>
      <h1>{Data[0].title}</h1>
    </div>
  );
}
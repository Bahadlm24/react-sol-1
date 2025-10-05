interface WelcomeProps {
  name: string;
  age?: number;
}

const Welcome = ({ name, age }: WelcomeProps) => {
  return (
    <div style={{ padding: '20px', border: '2px solid #61dafb', borderRadius: '10px', margin: '10px' }}>
      <h2>Merhaba, {name}! 👋</h2>
      {age && <p>Yaşın: {age}</p>}
      <p>React öğrenmeye hoş geldin!</p>
    </div>
  );
};

export default Welcome;

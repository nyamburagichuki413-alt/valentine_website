export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(#fbcfe8, #fff)',
      fontFamily: 'sans-serif',
      textAlign: 'center'
    }}>
      <div>
        <h1 style={{ fontSize: '3rem', color: '#db2777' }}>
          Melvin ❤️
        </h1>
        <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
          A little place filled with love, made just for you.
        </p>
        <p style={{ marginTop: '2rem', color: '#ec4899' }}>
          Will you be my Valentine? 💕
        </p>
      </div>
    </div>
  )
}
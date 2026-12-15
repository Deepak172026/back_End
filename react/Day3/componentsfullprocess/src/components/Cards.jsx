
const Cards = ({ title, children }) => {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-md">
      <h2 className="text-xl font-bold mb-3">
        {title}
      </h2>

      {children}
    </div>
  )
}

export default Cards

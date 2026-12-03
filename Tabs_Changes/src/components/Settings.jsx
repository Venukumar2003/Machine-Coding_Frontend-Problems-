
const Settings = ({ data, setData }) => {
  const { theme } = data;

  const handleChange = (e,) => {
    setData(prevStatae => ({
      ...prevStatae,
      theme: e.target.name
    }))
  }


  return (
    <div>
      <div>
        <label>
          <input type="radio"
            name="dark"
            onChange={handleChange}
            checked={theme === "dark"} /> Dark
        </label>
      </div>

      <div>
        <label>
          <input type="radio"
            name="light"
            onChange={handleChange}
            checked={theme === "light"} /> Light
        </label>
      </div>

    </div>
  )
}

export default Settings
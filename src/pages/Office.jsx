import axios from "axios";
import React, { useEffect, useState } from "react";

const Office = () => {
  const [offices, setOffices] = useState([]);
  const [selectedOffice, setSelectedOffice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [officeName, setOfficeName] = useState("");
  const [officeLocation, setOfficeLocation] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchUsers() {
    try {
      const response = await axios.get("http://localhost:8088/api/office");
      setOffices(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function deleteOffice(officeNumber) {
    try {
      await axios.delete(`http://localhost:8088/api/office/${officeNumber}`);
      fetchUsers();
    } catch (error) {
      console.error(error);
    }
  }

  function startEditing(officeNumber) {
    const user = offices.find((office) => office.officeId == officeNumber);
    setSelectedOffice(user);

    setOfficeName(user.name);
    setOfficeLocation(user.location);
  }

  async function updateOffice() {
    try {
      await axios.put(
        `http://localhost:8088/api/office/${selectedOffice.officeId}`,
        { ...selectedOffice, name: officeName, location: officeLocation },
      );
      setSelectedOffice(null);
      fetchUsers();
    } catch (error) {
      console.error(error);
    }
  }
  const filteredOffices = searchTerm.trim()
    ? offices.filter((office) =>
        searchTerm.startsWith("CL")
          ? office.officeId.includes(searchTerm)
          : office.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : offices;
  return (
    <div>
      <h1>Offices</h1>
      <div>
        <input
          id="search-box"
          type="text"
          placeholder="Search offices....."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {/* <button></button> */}
      </div>

      <table>
        <thead>
          <tr>
            <th>Office Number</th>
            <th>Office Name</th>
            <th>Office Location</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="4">Loading....</td>
            </tr>
          ) : offices.length == 0 ? (
            <tr>
              <td colSpan="4">No offices available</td>
            </tr>
          ) : filteredOffices.length == 0 ? (
            <tr>
              <td colSpan="4">No matching offices found</td>
            </tr>
          ) : (
            filteredOffices.map((office) => (
              <tr key={office.officeId}>
                <td>{office.officeId}</td>
                <td>
                  {selectedOffice &&
                  selectedOffice.officeId == office.officeId ? (
                    <input
                      type="text"
                      value={officeName}
                      onChange={(e) => setOfficeName(e.target.value)}
                    />
                  ) : (
                    office.name
                  )}
                </td>
                <td>
                  {" "}
                  {selectedOffice &&
                  selectedOffice.officeId == office.officeId ? (
                    <input
                      type="text"
                      value={officeLocation}
                      onChange={(e) => setOfficeLocation(e.target.value)}
                    />
                  ) : (
                    office.location
                  )}
                </td>
                <td>
                  <div id="action-buttons">
                    <button onClick={() => deleteOffice(office.officeId)}>
                      DELETE
                    </button>
                    {selectedOffice &&
                    selectedOffice.officeId == office.officeId ? (
                      <button onClick={() => updateOffice()}>SAVE</button>
                    ) : (
                      <button onClick={() => startEditing(office.officeId)}>
                        UPDATE
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Office;

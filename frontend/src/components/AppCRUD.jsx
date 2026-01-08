import { useState, useEffect } from "react";
import axios from "axios";

import { Link } from "react-router-dom";

const AppCRUD = () => {
  const [datamahasiswa, setmahasiswa] = useState([]);

  const getdata = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/mahasiswa/getData"
      );
      console.log(data.data);
      setmahasiswa(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  return (
    <div>
      <div className="app-crud">
        <Link to="/addData" className="add-data">
          Tambah Data
        </Link>
        <table>
          <tbody>
            <tr>
              <th>No</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Jurusan</th>
              <th>Action</th>
            </tr>
            {datamahasiswa.map((data, index) => {
              return (
                <tr key={data._id}>
                  <td>{index + 1}</td>
                  <td>{data.npm}</td>
                  <td>{data.nama}</td>
                  <td>{data.jurusan}</td>
                  <td>
                    <Link to="/editData">Edit</Link>
                    <button>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppCRUD;

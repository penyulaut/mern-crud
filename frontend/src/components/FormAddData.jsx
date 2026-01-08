import { useNavigate } from "react-router-dom";

import { useState, useEffect } from "react";
import axios from "axios";


const FormAddData = () => {
  const navigate = useNavigate();
  const [npm, setnpm] = useState("");
  const [nama, setnama] = useState("");
  const [jurusan, setjurusan] = useState("");

  //addData
  const addData = async(e)=>{
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/mahasiswa/addData",{
        npm,
        nama,
        jurusan,
      });
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    addData();
  })

  return (
    <div className="form-add-data">
      <form onSubmit={addData}>
        <table>
          <tbody>
            <tr>
              <td>
                <label htmlFor="npm">NPM</label>
              </td>
              <td>
                <input type="text" name="npm" id="npm" placeholder="Masukkan NPM" value={npm} onChange={(e) => setnpm(e.target.value)} required/>
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="nama">NAMA LENGKAP</label>
              </td>
              <td>
                <input type="text" name="nama" id="nama" placeholder="Masukkan Nama Lengkap" value={nama} onChange={(e) => setnama(e.target.value)} required/>
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="jurusan">JURUSAN</label>
              </td>
              <td>
                <select name="jurusan" id="jurusan" value={jurusan} onChange={(e) => setjurusan(e.target.value)} required>
                  <option value="">...</option>
                  <option value="Teknik Informatika">Teknik Informatika</option>
                  <option value="Teknik Mesin">Teknik Mesin</option>
                  <option value="Teknik Kimia">Teknik Kimia</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>
                <tr className="btn">
                  <button onClick={()=> navigate("/")}>Kembali</button>
                  <button type="submit">Add Data</button>
                </tr>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
};

export default FormAddData;

import { useNavigate } from "react-router-dom";


const FormEditData = () => {
  const navigate = useNavigate();

  return (
    <div className="form-add-data">
      <form action="">
        <table>
          <tbody>
            <tr>
              <td>
                <label htmlFor="npm">NPM</label>
              </td>
              <td>
                <input type="text" name="npm" id="npm" placeholder="Masukkan NPM" required/>
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="nama">NAMA LENGKAP</label>
              </td>
              <td>
                <input type="text" name="nama" id="nama" placeholder="Masukkan Nama Lengkap" required/>
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="jurusan">JURUSAN</label>
              </td>
              <td>
                <select name="jurusan" id="jurusan" required>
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
                  <button type="submit">Update Data</button>
                </tr>
              </td>
            </tr> 
          </tbody>
        </table>
      </form>
    </div>
  );
};

export default FormEditData;

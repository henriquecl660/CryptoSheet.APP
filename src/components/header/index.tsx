import logo from "../../assets/logo.png"
import { Link } from "react-router-dom";
import { FiUser, FiLogIn } from "react-icons/fi";
import {UserProps} from '../../contexts/authContext'

export function Header() {

  const UserPropsEmpty:UserProps = {
    name:  null,
    uuid:  null,
    accessToken: null,
    refreshToken: null,    
    signed: false  
  }
  const localStorageItem = localStorage.getItem('user') != null?  JSON.parse(localStorage.getItem('user')!) : UserPropsEmpty;
  const user:UserProps = localStorageItem;
   console.log(`Index: signed ${user.signed}`)
  return (
    <div className="w-full flex items-center justify-center h-24 bg-white drop-shadow mb-4">
      <header className="flex w-full items-center justify-between px-4 mx-auto">
        <div className="flex items-center">
          <img
              src = {logo}
              alt = "Logo do site"
              height={16}
              width={88}
          />
          <p className="font-bold"> Crypto Sheet</p>
         
        </div>
        {user.signed && (
        <Link to="/sheetData">
          <div className="border-2 rounded-full p-1 border-gray-900">
            <FiUser size = {24} color="#000"/>
          </div>
        </Link>
        )}

        {!user.signed && (
        <Link to="/">
          <div className="border-2 rounded-full p-1 border-gray-900">      
            <FiLogIn size = {24} color="#000"/>
          </div>    
        </Link>
        )}
      </header>
    </div>
  )
}
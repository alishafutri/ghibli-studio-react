import { TextInput } from "flowbite-react";
import { IoIosSearch } from "react-icons/io";

export default function SearchComp({ processSearch }) {
    return(
        <TextInput type="text" icon={IoIosSearch} placeholder="cari movies..." 
        className="w-80" onKeyUp={processSearch}/>
    )
}   
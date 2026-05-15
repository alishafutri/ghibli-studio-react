import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropdownComp({ processSort }) {
    return (
    <Dropdown color="alternative" label="Urutkan" dismissOnClick={false}>
      <DropdownItem onClick={() => processSort("tahun terbaru")}>Tahun Terbaru</DropdownItem>
      <DropdownItem onClick={() => processSort("tahun terlama")}>Tahun Terlama</DropdownItem>
      <DropdownItem onClick={() => processSort("alfabet menurun")}>Alfabet Z-A</DropdownItem>
      <DropdownItem onClick={() => processSort("alfabet menaik")}>Alfabet A-Z</DropdownItem>
    </Dropdown>
    )
}
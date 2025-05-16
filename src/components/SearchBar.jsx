import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Calendar } from "primereact/calendar";
import { useState } from "react";
import { Chips } from "primereact/chips";
import { FloatLabel } from "primereact/floatLabel";
import { classNames } from "primereact/utils";

function SearchBar({ searchQuery, setSearchQuery, onSearch }) {
  const [date, setDate] = useState(null);
  const [value, setValue] = useState("");
  console.log("Date", date);
  return (
    <>
      <div className="flex justify-center items-center m-8">
        <IconField iconPosition="right">
          <InputIcon className="pi pi-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          <InputText
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-72 px-4 py-2  rounded-md pl-10 border border-gry 200 focus:outline-none"
          />
        </IconField>
        <Button
          label="Search"
          onClick={onSearch}
          pt={{
            root: {
              className:
                "bg-blue-500 hover:bg-blue-600 border-none ml-3 px-4 py-2 rounded-md",
            },
            label: { className: "text-white" },
          }}
        />
      </div>
      <div className="flex-auto">
        <label
          htmlFor="buttondisplay"
          className="ml-4 font-medium block mb-2 text-lg"
        >
          Calendar
        </label>
        <Calendar
          value={date}
          onChange={(e) => setDate(e.value)}
          showIcon
          pt={{
            root: { className: "border border-gray-500 rounded-md ml-4" },
            input: {
              root: {
                className: "focus:outline-red focus:shadow-none"
              }
            },
            dropdownButton: {
             root:{
               className:
                "bg-blue-500 text-white p-2 rounded-r-md hover:bg-blue-600 border-0",
             }
            },
            buttonbar:{
            
            }
          }}
        />
        <div className="card p-fluid mt-4">
          <FloatLabel>
            <Chips
              id="username"
              value={value}
              onChange={(e) => setValue(e.value)}
              pt={{
                root: {
                  className: "border border-gray-500 p-2 w-42 ml-4  rounded-md",
                },
              }}
              inputStyle={{
                outline: "none",
                boxShadow: "none",
              }}
            />
            <label htmlFor="username" className="pl-2 ">
              Username
            </label>
          </FloatLabel>
        </div>
      </div>
    </>
  );
}

export default SearchBar;

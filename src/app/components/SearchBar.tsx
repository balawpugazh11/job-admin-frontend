import React, { useState } from "react";
import styles from "../styles/SearchBar.module.css";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

// If you pass props, define the type here, but if not, leave as FC
const locations: string[] = [
  "London",
  "Manchester",
  "Birmingham",
  "Leeds",
  "Glasgow",
  "Remote",
];
const jobTypes: string[] = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Freelance",
];

const SearchBar: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<string>("Preferred Location");
  const [selectedJobType, setSelectedJobType] = useState<string>("Job type");
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 30]);
  const [showLocationDropdown, setShowLocationDropdown] = useState<boolean>(false);
  const [showJobTypeDropdown, setShowJobTypeDropdown] = useState<boolean>(false);

  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchInputContainer}>
        <MagnifyingGlassIcon className={styles.searchIcon} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search jobs, roles"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className={styles.dropdownContainer}>
        <div
          className={styles.dropdownText}
          onClick={() => setShowLocationDropdown(!showLocationDropdown)}
        >
          <MapPinIcon className={styles.locationIcon} />
          {selectedLocation}
          <ChevronDownIcon width={18} className={styles.chevronIcon} />
        </div>
        {showLocationDropdown && (
          <ul className={styles.dropdownMenu}>
            {locations.map((loc, i) => (
              <li
                key={i}
                onClick={() => {
                  setSelectedLocation(loc);
                  setShowLocationDropdown(false);
                }}
              >
                {loc}
              </li>
            ))}
          </ul>
        )}
        <div
          className={styles.dropdownText}
          onClick={() => setShowJobTypeDropdown(!showJobTypeDropdown)}
        >
          {selectedJobType}
          <ChevronDownIcon width={18} className={styles.chevronIcon} />
        </div>
        {showJobTypeDropdown && (
          <ul className={styles.dropdownMenu}>
            {jobTypes.map((type, i) => (
              <li
                key={i}
                onClick={() => {
                  setSelectedJobType(type);
                  setShowJobTypeDropdown(false);
                }}
              >
                {type}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className={styles.salaryRange}>
        <label className={styles.salaryLabel}>Salary Per Month</label>
        <input
          type="range"
          min={0}
          max={30}
          value={salaryRange[1]}
          onChange={(e) =>
            setSalaryRange([salaryRange[0], Number(e.target.value)])
          }
        />
      </div>
    </div>
  );
};

export default SearchBar;

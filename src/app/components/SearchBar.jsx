import React, { useState } from "react";
import styles from "../styles/SearchBar.module.css";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] =
    useState("Preferred Location");
  const [selectedJobType, setSelectedJobType] = useState("Job type");
  const [salaryRange, setSalaryRange] = useState([50, 80]);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showJobTypeDropdown, setShowJobTypeDropdown] = useState(false);

  const locations = [
    "London",
    "Manchester",
    "Birmingham",
    "Leeds",
    "Glasgow",
    "Remote",
  ];

  const jobTypes = [
    "Full-time",
    "Part-time",
    "Contract",
    "Internship",
    "Freelance",
  ];

  const handleSalaryChange = (index, value) => {
    const newRange = [...salaryRange];
    newRange[index] = value;
    setSalaryRange(newRange);
  };

  return (
    <div className={styles.searchContainer}>
      {/* Search Input Section */}
      <div className={styles.searchInputContainer}>
        <MagnifyingGlassIcon className={styles.searchIcon} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search By Job Title, Role"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Filter Section */}
      <div className={styles.filterSection}>
        {/* Location Dropdown */}
        <div className={styles.dropdownContainer}>
          <MapPinIcon className={styles.locationIcon} />
          <div
            className={`${styles.dropdownText} ${styles.preferredLocation}`}
            onClick={() => setShowLocationDropdown(!showLocationDropdown)}
          >
            {selectedLocation}
          </div>
          <ChevronDownIcon
            className={styles.dropdownIcon}
            onClick={() => setShowLocationDropdown(!showLocationDropdown)}
          />

          {showLocationDropdown && (
            <div className={styles.dropdownMenu}>
              {locations.map((location) => (
                <div
                  key={location}
                  className={styles.dropdownItem}
                  onClick={() => {
                    setSelectedLocation(location);
                    setShowLocationDropdown(false);
                  }}
                >
                  {location}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Job Type Dropdown */}
        <div className={styles.dropdownContainer}>
          <div
            className={`${styles.dropdownText} ${styles.jobType}`}
            onClick={() => setShowJobTypeDropdown(!showJobTypeDropdown)}
          >
            {selectedJobType}
          </div>
          <ChevronDownIcon
            className={styles.dropdownIcon}
            onClick={() => setShowJobTypeDropdown(!showJobTypeDropdown)}
          />

          {showJobTypeDropdown && (
            <div className={styles.dropdownMenu}>
              {jobTypes.map((type) => (
                <div
                  key={type}
                  className={styles.dropdownItem}
                  onClick={() => {
                    setSelectedJobType(type);
                    setShowJobTypeDropdown(false);
                  }}
                >
                  {type}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Salary Range Slider */}
        <div className={styles.salaryContainer}>
          <div className={styles.salaryLabel}>Salary Per Month</div>
          <div className={styles.salaryRange}>
            ₹{salaryRange[0]}k - ₹{salaryRange[1]}k
          </div>

          <div className={styles.sliderContainer}>
            <div
              className={styles.sliderTrack}
              style={{
                left: `${(salaryRange[0] / 100) * 100}%`,
                width: `${((salaryRange[1] - salaryRange[0]) / 100) * 100}%`,
              }}
            />
            <input
              type="range"
              min="0"
              max="100"
              value={salaryRange[0]}
              onChange={(e) => handleSalaryChange(0, parseInt(e.target.value))}
              className={`${styles.sliderHandle} ${styles.left}`}
            />
            <input
              type="range"
              min="0"
              max="100"
              value={salaryRange[1]}
              onChange={(e) => handleSalaryChange(1, parseInt(e.target.value))}
              className={`${styles.sliderHandle} ${styles.right}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;

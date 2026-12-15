import React from "react";
import styles from "./MachineTable.module.css"; // Optional CSS module

const MachineTable = () => {
  const machines = [
    { sr: 1, description: "VMC-1", make: "TAL", qty: "02", size: "800 × 500 × 500" },
    { sr: 2, description: "VMC-2", make: "Macpower", qty: "01", size: "1500 × 840 × 800" },
    { sr: 3, description: "Horizontal Milling Machine", make: "France", qty: "01", size: "700 × 300 × 300" },
    { sr: 4, description: "Lathe Machine", make: "Parmar", qty: "02", size: "7 Feet" },
    { sr: 5, description: "M1TR Machine", make: "Pacmill", qty: "02", size: "950 × 500 × 500" },
    { sr: 6, description: "EDM", make: "Sparkonix", qty: "01", size: "600 × 300 × 300" },
    { sr: 7, description: "Compressor", make: "Ingersoll", qty: "01", size: "7 HP" },
    { sr: 8, description: "Crane (AUTO)", make: "-", qty: "02", size: "3 Ton" },
    { sr: 9, description: "Magnetic Drill Machine", make: "-", qty: "01", size: "Ø 30mm" },
    { sr: 10, description: "Welding Machine", make: "Copper", qty: "01", size: "-" },
    { sr: 11, description: "Surface Grinding", make: "TOS", qty: "01", size: "600 × 300 × 300" },
  ];

  return (
    <section className={styles.tableSection}>
      <h2 className={styles.title}>Machine & Equipment List</h2>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Sr.No</th>
              <th>Description</th>
              <th>Make</th>
              <th>Qty</th>
              <th>Size / Capacity</th>
            </tr>
          </thead>
          <tbody>
            {machines.map((machine) => (
              <tr key={machine.sr}>
                <td>{machine.sr}</td>
                <td>{machine.description}</td>
                <td>{machine.make}</td>
                <td>{machine.qty}</td>
                <td>{machine.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default MachineTable;

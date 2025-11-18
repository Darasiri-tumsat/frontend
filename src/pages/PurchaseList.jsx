import React from "react";
import "./PurchaseList.css";
import { MdAdd, MdRefresh, MdFilterList, MdCheckBox } from "react-icons/md";

const sampleRows = [
  {
    po_number: "PO-0001",
    id: "3ecc0e63",
    company_id: "",
    vendor_id: "Vendor 1",
    order_date: "11/5/2025",
    expected_delivery_date: "11/5/2025",
    status: "",
    subtotal: "$100.00",
    discount_amount: "",
    tax_included: "Y",
    tax_percent: "$7.00",
    tax_amount: "$7.00",
    total_amount: "107",
    notes: "",
    tax_sequence: "AB44558",
  },
  {
    po_number: "I;lll",
    id: "605448a2",
    company_id: "",
    vendor_id: "Vendor 1",
    order_date: "11/6/2025",
    expected_delivery_date: "11/6/2025",
    status: "",
    subtotal: "",
    discount_amount: "",
    tax_included: "Y",
    tax_percent: "",
    tax_amount: "",
    total_amount: "",
    notes: "",
    tax_sequence: "",
  },
];

export default function PurchaseList({ rows = sampleRows, onAdd = () => {} }) {
  return (
    <div className="purchase-page">
      {/* Header line */}
      <div className="purchase-header">
        <h2>Purchase</h2>
        <div className="purchase-actions">
          <button className="btn icon" title="Refresh"><MdRefresh size={18} /></button>
          <button className="btn icon" title="Filter"><MdFilterList size={18} /></button>
          <button className="btn icon" title="Select"><MdCheckBox size={18} /></button>
          <button className="btn primary" onClick={onAdd}><MdAdd size={18}/> <span>Add</span></button>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrap">
        <table className="purchase-table">
          <thead>
            <tr>
              <th>PO Number</th>
              <th>id</th>
              <th>company_id</th>
              <th>vendor_id</th>
              <th>order_date</th>
              <th>expected_delivery_date</th>
              <th>status</th>
              <th>subtotal</th>
              <th>discount_amount...</th>
              <th>tax_included</th>
              <th>tax_percent</th>
              <th>tax_amount</th>
              <th>total_amount</th>
              <th>notes</th>
              <th>tax_sequence</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.po_number}</td>
                <td>{r.id}</td>
                <td>{r.company_id}</td>
                <td>{r.vendor_id}</td>
                <td>{r.order_date}</td>
                <td>{r.expected_delivery_date}</td>
                <td>{r.status}</td>
                <td>{r.subtotal}</td>
                <td>{r.discount_amount}</td>
                <td>{r.tax_included}</td>
                <td>{r.tax_percent}</td>
                <td>{r.tax_amount}</td>
                <td>{r.total_amount}</td>
                <td>{r.notes}</td>
                <td>{r.tax_sequence}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={15} className="empty">No data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ==========================================================================
   ClotheStock — Complete 71-Screen Interactive UI Prototype (M0 through M16)
   Follows All_Designs_Merged.pdf verbatim across all modules, roles & layouts.
   ========================================================================== */

const SIDEBAR_GROUPS = [
  { id: "dashboard", label: "Dashboard", defaultScreen: "M13-S01", screens: ["M13-S01"] },
  { id: "sales", label: "Sales", defaultScreen: "M10-S02", screens: ["M10-S01", "M10-S02", "M10-S03", "M10-S04", "M10-S05", "CD-01", "CD-02", "M10-S07"] },
  { id: "returns", label: "Returns", defaultScreen: "M11-S04", screens: ["M11-S01", "M11-S02", "M11-S03", "M11-S04", "M11-S05"] },
  { id: "inventory", label: "Inventory", defaultScreen: "M8-S01", screens: ["M8-S01", "M8-S02", "M8-S03", "M8-S04", "M8-S05"] },
  { id: "products", label: "Products", defaultScreen: "M3-S01", screens: ["M3-S01", "M3-S02", "M3-S03", "M2-S01", "M2-S02", "M2-S03", "M2-S04", "M2-S05", "M4-S01", "M4-S02", "M4-S03"] },
  { id: "purchasing", label: "Purchasing", defaultScreen: "M9-S01", screens: ["M9-S01", "M9-S02", "M9-S03", "M9-S04", "M9-S05"] },
  { id: "suppliers", label: "Suppliers", defaultScreen: "M5-S01", screens: ["M5-S01", "M5-S02"] },
  { id: "customers", label: "Customers", defaultScreen: "M6-S01", screens: ["M6-S01", "M6-S02"] },
  { id: "staff", label: "Staff", defaultScreen: "M16-S01", screens: ["M16-S01", "M16-S02", "M16-S03", "M16-S04", "M16-S05", "M16-S06", "M16-S07", "M16-S08", "M16-S09"] },
  { id: "finance", label: "Finance", defaultScreen: "M7-S01", screens: ["M7-S01", "M7-S02", "M7-S03", "M7-S04"] },
  { id: "money", label: "Money", defaultScreen: "M12-S01", screens: ["M12-S01", "M12-S02", "M12-S03", "M12-S04"] },
  { id: "insights", label: "Insights", defaultScreen: "M13-S02", screens: ["M13-S02", "M13-S03"] },
  { id: "approvals", label: "Approvals", badge: "4", defaultScreen: "M0-S01", screens: ["M0-S01", "M0-S02"] },
  { id: "sync", label: "Sync", badge: "2", defaultScreen: "M15-S01", screens: ["M15-S01", "M15-S02", "M15-S03"] },
  { id: "setup", label: "Setup", defaultScreen: "M0-S03", screens: ["M0-S03", "M0-S04", "M1-S01", "M1-S02", "M1-S03", "M1-S04", "M1-S05", "M1-S06"] }
];

const SCREENS = {
  /* ==================== M0: SHARED CORE ==================== */
  "M0-S01": {
    group: "approvals",
    breadcrumb: "Shared Core > Approvals Inbox",
    title: "Approvals Inbox",
    subtitle: "Sab pending approvals ek jagah dekhna aur decide karna",
    roles: "Manager, Owner, Auditor (read)",
    perm: "approval.view, approval.decide",
    actions: `<button class="btn" onclick="toast('Approval history exported')">Export history</button>`,
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Pending (4)</button>
        <button class="tab-btn" onclick="toast('Showing resolved approval history')">History</button>
      </div>
      <div class="split-layout">
        <div class="list-stack">
          <div class="select-card active">
            <div style="display:flex;justify-content:space-between;"><strong>Discount over limit</strong><span class="status-pill pill-warning">Pending</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Ali Raza &bull; PKR 1,200 &bull; 2 min ago</div>
          </div>
          <div class="select-card" onclick="toast('Selected Stock adjustment request')">
            <div style="display:flex;justify-content:space-between;"><strong>Stock adjustment</strong><span class="status-pill pill-warning">Pending</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Hira Malik &bull; 12 pcs damaged</div>
          </div>
          <div class="select-card" onclick="toast('Selected Supplier payment request')">
            <div style="display:flex;justify-content:space-between;"><strong>Supplier payment</strong><span class="status-pill pill-warning">Pending</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Usman Tariq &bull; PKR 98,200</div>
          </div>
          <div class="select-card" onclick="toast('Selected Expense approval request')">
            <div style="display:flex;justify-content:space-between;"><strong>Expense</strong><span class="status-pill pill-warning">Pending</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Sana Khan &bull; PKR 4,500</div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Request detail <span class="status-pill pill-warning">Pending</span></div>
          <div class="form-grid">
            <div><span class="kpi-label">Type</span><div><strong>Discount over limit</strong></div></div>
            <div><span class="kpi-label">Requested by</span><div><strong>Ali Raza (Cashier)</strong></div></div>
            <div><span class="kpi-label">Amount</span><div><strong>PKR 1,200.00</strong></div></div>
            <div><span class="kpi-label">Branch</span><div><strong>Main Branch</strong></div></div>
            <div class="form-group full"><span class="kpi-label">Reason</span><div>Customer is a regular, asked for extra 10 percent off</div></div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px;border-top:1px solid var(--border);padding-top:14px;">
            <button class="btn" onclick="navigateTo('M10-S02')">Open document</button>
            <button class="btn btn-danger-outline" onclick="toast('Request rejected and logged')">Reject</button>
            <button class="btn btn-primary" onclick="toast('Request approved!')">Approve</button>
          </div>
        </div>
      </div>`
  },

  "M0-S02": {
    group: "approvals",
    breadcrumb: "Shared Core > Audit Log Viewer",
    title: "Audit Log Viewer",
    subtitle: "Kisne, kab, kahan se, kya badla: poora audit trail",
    roles: "Owner, Auditor, Manager (own branch)",
    perm: "audit.view, audit.export",
    actions: `<button class="btn" onclick="toast('Audit log CSV exported')">Export</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search record id..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Date range: Today</option><option>Last 7 days</option></select>
        <select class="select filter-select"><option>User: All</option><option>Ayesha Khan</option><option>Ali Raza</option></select>
        <select class="select filter-select"><option>Module: All</option><option>POS</option><option>Approvals</option><option>HR</option><option>Finance</option></select>
        <select class="select filter-select"><option>Branch: All</option><option>Main</option><option>Johar</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Time</th><th>User</th><th>Action</th><th>Module</th><th>Record ID</th><th>Branch</th><th>Device</th><th>IP</th></tr></thead>
          <tbody>
            <tr><td>02-Dec 09:14</td><td>Ayesha Khan</td><td><span class="status-pill pill-success">Approve</span></td><td>Approvals</td><td>APR-00412</td><td>Main</td><td>D01</td><td>192.168.1.14</td></tr>
            <tr><td>02-Dec 09:02</td><td>Ali Raza</td><td><span class="status-pill pill-info">Open shift</span></td><td>POS</td><td>SH-0412</td><td>Main</td><td>D01</td><td>192.168.1.21</td></tr>
            <tr><td>01-Dec 18:40</td><td>Owner</td><td><span class="status-pill pill-warning">Reveal CNIC</span></td><td>HR</td><td>EMP-0007</td><td>Main</td><td>Office-PC</td><td>192.168.1.5</td></tr>
            <tr><td>01-Dec 17:12</td><td>Hira Malik</td><td>Stock adjustment</td><td>Inventory</td><td>ADJ-00031</td><td>Johar</td><td>D02</td><td>192.168.2.9</td></tr>
            <tr><td>01-Dec 12:30</td><td>Usman Tariq</td><td>Post voucher</td><td>Finance</td><td>JV-00045</td><td>Main</td><td>Office-PC</td><td>192.168.1.7</td></tr>
          </tbody>
        </table>
        <div class="table-footer"><span>Showing 1-5 of 128</span><span>Page 1 of 3</span></div>
      </div>`
  },

  "M0-S03": {
    group: "setup",
    breadcrumb: "Shared Core > Settings",
    title: "Settings",
    subtitle: "Business numbers aur rules ek jagah",
    roles: "Owner (edit), Manager (view)",
    perm: "settings.view, settings.edit",
    actions: `<button class="btn" onclick="navigateTo('M0-S02')">Change history</button><button class="btn btn-primary" onclick="toast('Settings saved to audit log')">Save</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Stock</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Allow negative stock</label><select class="select"><option>Off</option><option>On (Requires reason)</option></select></div>
              <div class="form-group"><label class="form-label">Reorder alert days</label><input class="input" value="7" /></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">POS and Cash</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Cash difference threshold</label><input class="input" value="500" /></div>
              <div class="form-group"><label class="form-label">Return window (days)</label><input class="input" value="7" /></div>
              <div class="form-group"><label class="form-label">Cash rounding</label><select class="select"><option>Nearest 1</option><option>Nearest 5</option><option>Nearest 10</option></select></div>
              <div class="form-group"><label class="form-label">Quick cash buttons</label><input class="input" value="500, 1000, 5000" /></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">Expense and Approvals</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Expense approval limit</label><input class="input" value="5,000" /></div>
              <div class="form-group"><label class="form-label">Discount approval limit (%)</label><input class="input" value="10" /></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">Numbering</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Receipt prefix</label><input class="input" value="D01" /></div>
              <div class="form-group"><label class="form-label">PO prefix</label><input class="input" value="PO" /></div>
            </div>
          </div>
        </div>
        <div>
          <div class="card">
            <div class="card-title">Change history</div>
            <p style="font-size:13px;color:var(--text-secondary);">Last change: <strong>01-Dec by Owner</strong></p>
            <p style="font-size:12px;color:var(--text-muted);margin-top:6px;">Every change is saved in the audit log.</p>
          </div>
          <div class="notice-banner notice-warning">
            <strong>Risky change — Confirm needed</strong><br />
            Turning Allow negative stock ON needs a reason and confirm.
          </div>
        </div>
      </div>`
  },

  "M0-S04": {
    group: "setup",
    breadcrumb: "Shared Core > Devices",
    title: "Devices",
    subtitle: "POS aur back-office devices approve ya block karna",
    roles: "Owner (manage), Manager (view)",
    perm: "device.manage",
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">All (4)</button>
        <button class="tab-btn">Pending (1)</button>
        <button class="tab-btn">Active (3)</button>
        <button class="tab-btn">Blocked (0)</button>
      </div>
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search device..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Branch: All</option><option>Main</option><option>Johar</option></select>
        <select class="select filter-select"><option>Type: All</option><option>POS</option><option>Back-office</option><option>Mobile</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Device Name</th><th>Type</th><th>Branch</th><th>Status</th><th>Last Seen</th><th>Receipt Prefix</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>POS-Counter-1</strong></td><td>POS</td><td>Main</td><td><span class="status-pill pill-success">Active</span></td><td>02-Dec 09:40</td><td>D01</td><td><button class="btn btn-sm btn-danger-outline" onclick="toast('Device blocked')">Block</button></td></tr>
            <tr><td><strong>POS-Counter-2</strong></td><td>POS</td><td>Main</td><td><span class="status-pill pill-success">Active</span></td><td>02-Dec 09:38</td><td>D02</td><td><button class="btn btn-sm btn-danger-outline" onclick="toast('Device blocked')">Block</button></td></tr>
            <tr><td><strong>Office-PC</strong></td><td>Back-office</td><td>Main</td><td><span class="status-pill pill-success">Active</span></td><td>02-Dec 09:10</td><td>001</td><td><button class="btn btn-sm btn-danger-outline" onclick="toast('Device blocked')">Block</button></td></tr>
            <tr><td><strong>New-Tablet</strong></td><td>Mobile</td><td>Johar</td><td><span class="status-pill pill-warning">Pending</span></td><td>02-Dec 08:55</td><td>—</td><td><button class="btn btn-sm btn-primary" onclick="toast('New-Tablet approved!')">Approve</button></td></tr>
          </tbody>
        </table>
        <div class="table-footer"><span>Showing 1-4 of 128</span><span>Page 1 of 3</span></div>
      </div>`
  },

  /* ==================== M1: COMPANY, USERS, ROLES ==================== */
  "M1-S01": {
    group: "setup",
    breadcrumb: "Company, Users, Roles > Company Profile",
    title: "Company Profile",
    subtitle: "Company ki bunyadi maloomat aur global settings",
    roles: "Owner",
    perm: "company.view, company.edit",
    actions: `<button class="btn btn-primary" onclick="toast('Company profile saved')">Save</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Identity</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Company name</label><input class="input" value="ClotheStock Garments" /></div>
              <div class="form-group"><label class="form-label">Phone</label><input class="input" value="041-1234567" /></div>
              <div class="form-group"><label class="form-label">Address</label><input class="input" placeholder="Enter address" /></div>
              <div class="form-group"><label class="form-label">Logo</label><input class="input" value="logo.png" readonly /></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">Tax and Currency</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Currency</label><input class="input" value="PKR" readonly /></div>
              <div class="form-group"><label class="form-label">Tax no.</label><input class="input" placeholder="Enter tax no." /></div>
              <div class="form-group"><label class="form-label">Timezone</label><input class="input" value="Asia/Karachi" /></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">Fiscal and Receipt</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Fiscal year start month</label><select class="select"><option>July</option><option>January</option></select></div>
              <div class="form-group"><label class="form-label">Receipt header</label><input class="input" placeholder="Enter receipt header" /></div>
              <div class="form-group full"><label class="form-label">Receipt footer</label><input class="input" placeholder="Enter receipt footer" /></div>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Preview</div>
          <div class="thermal-receipt" style="text-align:center;">
            <strong>ClotheStock Garments</strong><br />
            Main Branch | 041-1234567<br /><br />
            <span style="color:var(--text-muted);">Receipt header and logo appear on every printed receipt</span>
          </div>
        </div>
      </div>`
  },

  "M1-S02": {
    group: "setup",
    breadcrumb: "Company, Users, Roles > Branches",
    title: "Branches",
    subtitle: "Branches banana aur unki setting (hours, printers, numbering)",
    roles: "Owner",
    perm: "branch.view, branch.manage",
    actions: `<button class="btn btn-primary" onclick="toast('New branch form ready')">+ New Branch</button>`,
    render: () => `
      <div class="split-layout">
        <div class="list-stack">
          <div class="select-card active">
            <div style="display:flex;justify-content:space-between;"><strong>Main Branch</strong><span class="status-pill pill-success">Active</span></div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">Faisalabad &bull; Code MAIN</div>
          </div>
          <div class="select-card">
            <div style="display:flex;justify-content:space-between;"><strong>Johar Town Branch</strong><span class="status-pill pill-success">Active</span></div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">Faisalabad &bull; Code JOHAR</div>
          </div>
          <div class="select-card">
            <div style="display:flex;justify-content:space-between;"><strong>Outlet Store</strong><span class="status-pill pill-neutral">Inactive</span></div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">Lahore &bull; Code OUT</div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Branch details <span class="status-pill pill-success">Active</span></div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Branch name</label><input class="input" value="Main Branch" /></div>
            <div class="form-group"><label class="form-label">Code *</label><input class="input" value="MAIN" /></div>
            <div class="form-group"><label class="form-label">Phone</label><input class="input" value="041-1234567" /></div>
            <div class="form-group"><label class="form-label">Address</label><input class="input" placeholder="Enter address" /></div>
          </div>
          <div class="card-title" style="margin-top:16px;">Hours, printers, numbering</div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Opening time</label><input class="input" value="10:00" /></div>
            <div class="form-group"><label class="form-label">Closing time</label><input class="input" value="22:00" /></div>
            <div class="form-group"><label class="form-label">Receipt printer</label><input class="input" value="EPSON TM-T20" /></div>
            <div class="form-group"><label class="form-label">Label printer</label><input class="input" value="TSC TE244" /></div>
            <div class="form-group"><label class="form-label">Default label template</label><input class="input" value="40x25" /></div>
            <div class="form-group"><label class="form-label">Receipt prefix</label><input class="input" value="D01" /></div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;">
            <button class="btn" onclick="toast('Test receipt sent to EPSON TM-T20')">Test print</button>
            <button class="btn btn-danger-outline" onclick="toast('Branch deactivated')">Deactivate</button>
            <button class="btn btn-primary" onclick="toast('Branch saved')">Save</button>
          </div>
        </div>
      </div>`
  },

  "M1-S03": {
    group: "setup",
    breadcrumb: "Company, Users, Roles > Users and Branch Assignment",
    title: "Users and Branch Assignment",
    subtitle: "Staff accounts banana, role aur branch dena",
    roles: "Owner",
    perm: "user.view, user.manage",
    actions: `<button class="btn btn-primary" onclick="toast('Create user modal opened')">+ New User</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search name or username..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Role: All</option><option>Manager</option><option>Cashier</option><option>Storekeeper</option><option>Accountant</option></select>
        <select class="select filter-select"><option>Branch: All</option><option>Main</option><option>Johar</option></select>
        <select class="select filter-select"><option>Status: All</option><option>Active</option><option>Locked</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Full Name</th><th>Username</th><th>Role</th><th>Branch</th><th>Status</th><th>Last Login</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>Ayesha Khan</strong></td><td>ayesha</td><td>Manager</td><td>Main</td><td><span class="status-pill pill-success">Active</span></td><td>02-Dec 09:02</td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm" onclick="toast('Password reset link sent')">Reset</button></td></tr>
            <tr><td><strong>Ali Raza</strong></td><td>ali.raza</td><td>Cashier</td><td>Main</td><td><span class="status-pill pill-success">Active</span></td><td>02-Dec 08:58</td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">Reset</button></td></tr>
            <tr><td><strong>Hira Malik</strong></td><td>hira</td><td>Storekeeper</td><td>Johar</td><td><span class="status-pill pill-success">Active</span></td><td>01-Dec 17:00</td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">Reset</button></td></tr>
            <tr><td><strong>Usman Tariq</strong></td><td>usman</td><td>Accountant</td><td>Main</td><td><span class="status-pill pill-success">Active</span></td><td>01-Dec 16:20</td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">Reset</button></td></tr>
            <tr><td><strong>Bilal Ahmed</strong></td><td>bilal</td><td>Cashier</td><td>Johar</td><td><span class="status-pill pill-danger">Locked</span></td><td>28-Nov 10:10</td><td><button class="btn btn-sm btn-primary" onclick="toast('Bilal Ahmed unlocked')">Unlock</button></td></tr>
          </tbody>
        </table>
        <div class="table-footer"><span>Showing 1-5 of 128</span><span>Page 1 of 3</span></div>
      </div>`
  },

  "M1-S04": {
    group: "setup",
    breadcrumb: "Company, Users, Roles > Roles and Permissions",
    title: "Roles and Permissions",
    subtitle: "Roles ke permissions dekhna aur badalna",
    roles: "Owner",
    perm: "role.view, role.manage",
    actions: `<button class="btn btn-primary" onclick="toast('Permissions matrix saved')">Save</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search permission..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Module group: All</option><option>POS</option><option>Inventory</option><option>Finance</option><option>HR</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Owner</th><th>Manager</th><th>Cashier</th><th>Storekeeper</th><th>Accountant</th><th>Auditor</th></tr></thead>
          <tbody>
            <tr><td><code>pos.sale.create</code></td><td><input type="checkbox" checked /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td></tr>
            <tr><td><code>pos.discount.apply</code></td><td><input type="checkbox" checked /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td></tr>
            <tr><td><code>inventory.cost.view</code></td><td><input type="checkbox" checked /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" checked /></td></tr>
            <tr><td><code>finance.voucher.post</code></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td></tr>
            <tr><td><code>reports.profit.view</code></td><td><input type="checkbox" checked /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td></tr>
            <tr><td><code>hr.salary.view</code></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M1-S05": {
    group: "setup",
    breadcrumb: "Company, Users, Roles > Role Limits",
    title: "Role Limits",
    subtitle: "Role-wise discount, refund aur approval limits",
    roles: "Owner",
    perm: "role.limits.manage",
    actions: `<button class="btn btn-primary" onclick="toast('Role limits updated')">Save</button>`,
    render: () => `
      <div class="filter-bar"><input class="input filter-input" placeholder="Search role..." oninput="filterTableRows(this.value)" /></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Role</th><th>Discount Percent</th><th>Refund Amount</th><th>Expense Limit</th><th>Adjustment Limit</th></tr></thead>
          <tbody>
            <tr><td><strong>Owner</strong></td><td>Unlimited</td><td>Unlimited</td><td>Unlimited</td><td>Unlimited</td></tr>
            <tr><td><strong>Manager</strong></td><td>[settings se]</td><td>[settings se]</td><td>[settings se]</td><td>[settings se]</td></tr>
            <tr><td><strong>Cashier</strong></td><td>[settings se]</td><td>Needs PIN</td><td>Petty only</td><td>No</td></tr>
            <tr><td><strong>Storekeeper</strong></td><td>No</td><td>No</td><td>No</td><td>Request only</td></tr>
            <tr><td><strong>Accountant</strong></td><td>No</td><td>No</td><td>[settings se]</td><td>No</td></tr>
          </tbody>
        </table>
        <div class="table-footer"><span>Showing 1-5 of 128</span><span>Page 1 of 3</span></div>
      </div>`
  },

  "M1-S06": {
    group: "setup",
    breadcrumb: "Company, Users, Roles > My Profile, PIN and Session",
    title: "My Profile, PIN and Session",
    subtitle: "Apna password/PIN badalna, active sessions dekhna",
    roles: "Every user",
    perm: "own account",
    actions: `<button class="btn btn-primary" onclick="toast('Password & PIN updated')">Change password</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Profile</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Full name</label><input class="input" value="Ayesha Khan" /></div>
              <div class="form-group"><label class="form-label">Phone</label><input class="input" value="0300-1234567" /></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">Change password</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Current password *</label><input class="input" type="password" placeholder="Enter current password" /></div>
              <div class="form-group"><label class="form-label">New password *</label><input class="input" type="password" placeholder="Enter new password" /></div>
              <div class="form-group"><label class="form-label">Confirm password *</label><input class="input" type="password" placeholder="Enter confirm password" /></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">Manager PIN</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">PIN (4-6 digits) *</label><input class="input" type="password" placeholder="Enter pin (4-6 digits)" /></div>
              <div class="form-group"><label class="form-label">Confirm PIN *</label><input class="input" type="password" placeholder="Enter confirm pin" /></div>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Active sessions</div>
          <div class="list-stack">
            <div class="select-card"><strong>POS-Counter-1</strong><div style="font-size:12px;color:var(--success-text);">Active now</div></div>
            <div class="select-card"><strong>Office-PC</strong><div style="font-size:12px;color:var(--text-muted);">2 hours ago</div></div>
          </div>
        </div>
      </div>`
  },

  /* ==================== M2: MASTER DATA ==================== */
  "M2-S01": {
    group: "products",
    breadcrumb: "Master Data > Master Data Hub",
    title: "Master Data Hub",
    subtitle: "Sab master lists ka ek entry point",
    roles: "Owner, Manager",
    perm: "masterdata.view",
    render: () => {
      const items = [
        ["Brands", "24 active", "M2-S02"], ["Colors", "18 active", "M2-S02"], ["Seasons", "4 active", "M2-S02"],
        ["Fabrics", "12 active", "M2-S02"], ["Units", "6 active", "M2-S02"], ["Genders", "4 active", "M2-S02"],
        ["Tax rates", "3 active", "M2-S02"], ["Categories", "31 active", "M2-S03"], ["Size sets", "5 active", "M2-S04"],
        ["Payment methods", "6 active", "M2-S05"], ["Expense categories", "14 active", "M2-S05"],
        ["Customer types", "4 active", "M2-S02"], ["Supplier categories", "6 active", "M2-S02"], ["Tags", "9 active", "M2-S02"]
      ];
      return `<div class="grid-4">${items.map(([name, count, target]) => `
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="font-weight:700;font-size:15px;">${name}</div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">${count}</div>
          </div>
          <div><button class="btn btn-sm" onclick="navigateTo('${target}')">Manage</button></div>
        </div>`).join("")}</div>`;
    }
  },

  "M2-S02": {
    group: "products",
    breadcrumb: "Master Data > Brands (generic master list)",
    title: "Brands (generic master list)",
    subtitle: "Brands, Colors, Seasons, Units wagaira ek hi pattern",
    roles: "Owner, Manager",
    perm: "masterdata.manage",
    actions: `<button class="btn btn-primary" onclick="toast('New brand dialog opened')">+ New Brand</button>`,
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Active (3)</button>
        <button class="tab-btn">Inactive (1)</button>
      </div>
      <div class="filter-bar"><input class="input filter-input" placeholder="Search name or code..." oninput="filterTableRows(this.value)" /></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Code</th><th>Linked Products</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>Ayesha Collection</strong></td><td>AYC</td><td>48</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">Deactivate</button></td></tr>
            <tr><td><strong>Noor Studio</strong></td><td>NOR</td><td>31</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">Deactivate</button></td></tr>
            <tr><td><strong>Zara Casual</strong></td><td>ZRC</td><td>12</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">Deactivate</button></td></tr>
            <tr><td><strong>Old Brand</strong></td><td>OLD</td><td>0</td><td><span class="status-pill pill-neutral">Inactive</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm btn-primary">Activate</button></td></tr>
          </tbody>
        </table>
        <div class="table-footer"><span>Showing 1-4 of 128</span><span>Page 1 of 3</span></div>
      </div>`
  },

  "M2-S03": {
    group: "products",
    breadcrumb: "Master Data > Category Tree",
    title: "Category Tree",
    subtitle: "Category hierarchy (Women > Kurti > Casual Kurti)",
    roles: "Owner, Manager",
    perm: "masterdata.manage",
    actions: `<button class="btn">New root</button><button class="btn btn-primary">+ New child</button>`,
    render: () => `
      <div class="split-layout">
        <div class="card" style="padding:0;overflow:hidden;">
          <div class="tree-row"><span><strong>Women</strong></span><span class="nav-badge">31</span></div>
          <div class="tree-row" style="padding-left:24px;"><span>Kurti</span><span class="nav-badge">18</span></div>
          <div class="tree-row selected" style="padding-left:40px;"><span>Casual Kurti</span><span class="nav-badge">10</span></div>
          <div class="tree-row" style="padding-left:40px;"><span>Formal Kurti</span><span class="nav-badge">8</span></div>
          <div class="tree-row" style="padding-left:24px;"><span>Trousers</span><span class="nav-badge">9</span></div>
          <div class="tree-row"><span><strong>Men</strong></span><span class="nav-badge">22</span></div>
          <div class="tree-row" style="padding-left:24px;"><span>Shalwar Kameez</span><span class="nav-badge">14</span></div>
          <div class="tree-row"><span><strong>Kids</strong></span><span class="nav-badge">6</span></div>
        </div>
        <div class="card">
          <div class="card-title">Category <span class="status-pill pill-success">Active</span></div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Name *</label><input class="input" value="Casual Kurti" /></div>
            <div class="form-group"><label class="form-label">Parent</label><input class="input" value="Kurti" /></div>
            <div class="form-group"><label class="form-label">Products linked</label><input class="input" value="10" readonly /></div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;">
            <button class="btn">Move</button>
            <button class="btn btn-danger-outline">Deactivate</button>
            <button class="btn btn-primary" onclick="toast('Category saved')">Save</button>
          </div>
        </div>
      </div>`
  },

  "M2-S04": {
    group: "products",
    breadcrumb: "Master Data > Size Sets and Sizes",
    title: "Size Sets and Sizes",
    subtitle: "Size sets aur unke sizes banana, order tay karna",
    roles: "Owner, Manager",
    perm: "masterdata.manage",
    actions: `<button class="btn btn-primary">+ New set</button>`,
    render: () => `
      <div class="split-layout">
        <div class="list-stack">
          <div class="select-card active"><div style="display:flex;justify-content:space-between;"><strong>Alpha sizes</strong><span class="status-pill pill-success">Active</span></div><div style="font-size:12px;color:var(--text-muted);margin-top:3px;">S, M, L, XL</div></div>
          <div class="select-card"><div style="display:flex;justify-content:space-between;"><strong>Waist sizes</strong><span class="status-pill pill-success">Active</span></div><div style="font-size:12px;color:var(--text-muted);margin-top:3px;">30, 32, 34, 36</div></div>
          <div class="select-card"><div style="display:flex;justify-content:space-between;"><strong>Kids</strong><span class="status-pill pill-success">Active</span></div><div style="font-size:12px;color:var(--text-muted);margin-top:3px;">2Y, 4Y, 6Y</div></div>
        </div>
        <div class="card">
          <div class="card-title">Size set <span class="status-pill pill-success">Active</span></div>
          <div class="form-group" style="max-width:300px;margin-bottom:14px;"><label class="form-label">Name</label><input class="input" value="Alpha sizes" /></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Size Label</th><th>Sort Order</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td><strong>S</strong></td><td>1</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
                <tr><td><strong>M</strong></td><td>2</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
                <tr><td><strong>L</strong></td><td>3</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
                <tr><td><strong>XL</strong></td><td>4</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
              </tbody>
            </table>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;">
            <button class="btn">Add size</button>
            <button class="btn btn-primary" onclick="toast('Size order saved')">Save order</button>
          </div>
        </div>
      </div>`
  },

  "M2-S05": {
    group: "products",
    breadcrumb: "Master Data > Payment Methods and Expense Categories",
    title: "Payment Methods and Expense Categories",
    subtitle: "Payment methods aur expense categories ko accounts se jodna",
    roles: "Owner, Accountant",
    perm: "masterdata.manage, finance.account.view",
    actions: `<button class="btn btn-primary">+ New</button>`,
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Payment methods</button>
        <button class="tab-btn">Expense categories</button>
      </div>
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search name..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Type: All</option><option>Cash</option><option>Card</option><option>Wallet</option></select>
        <select class="select filter-select"><option>Status: All</option><option>Active</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Method Type</th><th>Linked Account</th><th>Needs Reference</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>Cash</strong></td><td>Cash</td><td>1010 Cash in Hand</td><td>No</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
            <tr><td><strong>Card</strong></td><td>Card</td><td>1020 Bank</td><td>Yes</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
            <tr><td><strong>JazzCash</strong></td><td>Wallet</td><td>1025 Wallet</td><td>Yes</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
            <tr><td><strong>Store credit</strong></td><td>Store credit</td><td>2200 Customer Credit</td><td>No</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
            <tr><td><strong>Credit</strong></td><td>Credit</td><td>1200 Receivables</td><td>No</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button></td></tr>
          </tbody>
        </table>
        <div class="table-footer"><span>Showing 1-5 of 128</span><span>Page 1 of 3</span></div>
      </div>`
  },

  /* ==================== M3: PRODUCTS & VARIANTS ==================== */
  "M3-S01": {
    group: "products",
    breadcrumb: "Products and Variants > Products List",
    title: "Products List",
    subtitle: "Sab styles dhoondna aur manage karna",
    roles: "Manager, Storekeeper, Owner",
    perm: "product.view, product.create",
    actions: `<button class="btn">Import Excel</button><button class="btn">Export</button><button class="btn btn-primary" onclick="navigateTo('M3-S02')">+ New Style</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search style, name, SKU, barcode..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Brand: All</option><option>Ayesha</option><option>Noor Studio</option></select>
        <select class="select filter-select"><option>Category: All</option><option>Kurti</option><option>Trousers</option></select>
        <select class="select filter-select"><option>Season: All</option><option>Summer</option><option>Winter</option></select>
        <select class="select filter-select"><option>Status: All</option><option>Active</option><option>Inactive</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Style Code</th><th>Name</th><th>Brand</th><th>Category</th><th>Season</th><th>Supplier</th><th>Variants</th><th>Status</th><th class="num">Total Stock</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>K-102</strong></td><td>Embroidered Lawn Kurti</td><td>Ayesha</td><td>Kurti</td><td>Summer</td><td>Noor Fabrics</td><td>12</td><td><span class="status-pill pill-success">Active</span></td><td class="num">148</td><td><button class="btn btn-sm" onclick="navigateTo('M3-S02')">Edit</button> <button class="btn btn-sm" onclick="navigateTo('M3-S03')">View</button></td></tr>
            <tr><td><strong>K-108</strong></td><td>Printed Cotton Kurti</td><td>Noor Studio</td><td>Kurti</td><td>Summer</td><td>Noor Fabrics</td><td>9</td><td><span class="status-pill pill-success">Active</span></td><td class="num">96</td><td><button class="btn btn-sm" onclick="navigateTo('M3-S02')">Edit</button> <button class="btn btn-sm" onclick="navigateTo('M3-S03')">View</button></td></tr>
            <tr><td><strong>T-210</strong></td><td>Cotton Trouser</td><td>Zara Casual</td><td>Trousers</td><td>All season</td><td>Zara Wholesale</td><td>8</td><td><span class="status-pill pill-success">Active</span></td><td class="num">210</td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm" onclick="navigateTo('M3-S03')">View</button></td></tr>
            <tr><td><strong>D-018</strong></td><td>Printed Dupatta</td><td>Ayesha</td><td>Dupatta</td><td>Winter</td><td>Bilal Garments</td><td>6</td><td><span class="status-pill pill-neutral">Inactive</span></td><td class="num">0</td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
            <tr><td><strong>S-044</strong></td><td>Khaddar Shawl</td><td>Noor Studio</td><td>Shawl</td><td>Winter</td><td>Hassan Textiles</td><td>4</td><td><span class="status-pill pill-danger">Discontinued</span></td><td class="num">14</td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
          </tbody>
        </table>
        <div class="table-footer"><span>Showing 1-5 of 128</span><span>Page 1 of 3</span></div>
      </div>`
  },

  "M3-S02": {
    group: "products",
    breadcrumb: "Products and Variants > Style Form and Variant Matrix",
    title: "Style Form and Variant Matrix",
    subtitle: "Parent style banana aur colors x sizes se variants generate karna",
    roles: "Manager, Storekeeper",
    perm: "product.create, product.edit",
    actions: `<button class="btn" onclick="toast('Generated 9 variants')">Generate variants</button><button class="btn">Add color</button><button class="btn">Upload image</button><button class="btn btn-primary" onclick="toast('Style & variants saved')">Save</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Details</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Style code</label><input class="input" value="Style code (auto)" readonly /></div>
              <div class="form-group"><label class="form-label">Name *</label><input class="input" placeholder="Enter name" /></div>
              <div class="form-group"><label class="form-label">Brand</label><select class="select"><option>Select brand</option><option>Ayesha</option><option>Noor Studio</option></select></div>
              <div class="form-group"><label class="form-label">Category *</label><select class="select"><option>Select category</option><option>Kurti</option><option>Trousers</option></select></div>
              <div class="form-group"><label class="form-label">Season</label><select class="select"><option>Select season</option><option>Summer</option><option>Winter</option></select></div>
              <div class="form-group"><label class="form-label">Fabric</label><select class="select"><option>Select fabric</option><option>Lawn</option><option>Cotton</option><option>Khaddar</option></select></div>
              <div class="form-group"><label class="form-label">Gender</label><select class="select"><option>Select gender</option><option>Women</option><option>Men</option><option>Kids</option></select></div>
              <div class="form-group"><label class="form-label">Supplier</label><select class="select"><option>Select supplier</option><option>Noor Fabrics</option></select></div>
              <div class="form-group"><label class="form-label">Unit</label><select class="select"><option>Select unit</option><option>Piece</option><option>Suit</option><option>Meter</option></select></div>
              <div class="form-group"><label class="form-label">Tax rate</label><select class="select"><option>Select tax rate</option><option>18% GST</option><option>0% Exempt</option></select></div>
              <div class="form-group"><label class="form-label">Base cost</label><input class="input" value="0.00" /></div>
              <div class="form-group"><label class="form-label">Base price</label><input class="input" value="0.00" /></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">Variant matrix</div>
            <div class="form-grid" style="margin-bottom:14px;">
              <div class="form-group"><label class="form-label">Colors</label><input class="input" value="Black, Navy, Maroon" /></div>
              <div class="form-group"><label class="form-label">Size set</label><input class="input" value="Alpha sizes" /></div>
              <div class="form-group"><label class="form-label">Reorder level</label><input class="input" value="5" /></div>
              <div class="form-group"><label class="form-label">Reorder quantity</label><input class="input" value="20" /></div>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>SKU</th><th>Color</th><th>Size</th><th>Barcode</th><th class="num">Base Cost</th><th class="num">Base Price</th></tr></thead>
                <tbody>
                  <tr><td><strong>K102-BLK-S</strong></td><td>Black</td><td>S</td><td>Auto-generate</td><td class="num">2,100.00</td><td class="num">3,500.00</td></tr>
                  <tr><td><strong>K102-BLK-M</strong></td><td>Black</td><td>M</td><td>Auto-generate</td><td class="num">2,100.00</td><td class="num">3,500.00</td></tr>
                  <tr><td><strong>K102-NVY-M</strong></td><td>Navy</td><td>M</td><td>Auto-generate</td><td class="num">2,100.00</td><td class="num">3,500.00</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div>
          <div class="card">
            <div class="card-title">Status <span class="status-pill pill-warning">Draft</span></div>
            <p style="font-size:13px;color:var(--text-secondary);">Draft style. Save karne par variants ban jayenge.</p>
          </div>
          <div class="card">
            <div class="card-title">Image</div>
            <div style="border:1px dashed var(--border-strong);border-radius:8px;padding:28px;text-align:center;color:var(--text-muted);cursor:pointer;" onclick="toast('File picker opened')">
              Upload front image
            </div>
          </div>
        </div>
      </div>`
  },

  "M3-S03": {
    group: "products",
    breadcrumb: "Products and Variants > Stock Matrix (Color x Size)",
    title: "Stock Matrix (Color x Size)",
    subtitle: "Ek style ka color x size stock ek nazar mein",
    roles: "Manager, Storekeeper, Cashier (read-only)",
    perm: "inventory.view",
    actions: `<button class="btn">Export</button><button class="btn btn-primary" onclick="navigateTo('M9-S01')">Reorder draft PO</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" value="Style K102 - Embroidered Lawn Kurti" />
        <select class="select filter-select"><option>Branch: Main</option><option>Johar</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Color</th><th>S</th><th>M</th><th>L</th><th>XL</th></tr></thead>
          <tbody>
            <tr><td><strong>Black</strong></td><td><strong>5</strong> <span class="status-pill pill-success">In stock</span></td><td><strong>10</strong> <span class="status-pill pill-success">In stock</span></td><td><strong>8</strong> <span class="status-pill pill-success">In stock</span></td><td><strong>3</strong> <span class="status-pill pill-warning">Low</span></td></tr>
            <tr><td><strong>Navy</strong></td><td><strong>4</strong> <span class="status-pill pill-warning">Low</span></td><td><strong>8</strong> <span class="status-pill pill-success">In stock</span></td><td><strong>6</strong> <span class="status-pill pill-success">In stock</span></td><td><strong>2</strong> <span class="status-pill pill-warning">Low</span></td></tr>
            <tr><td><strong>Maroon</strong></td><td><strong>3</strong> <span class="status-pill pill-warning">Low</span></td><td><strong>7</strong> <span class="status-pill pill-success">In stock</span></td><td><strong>5</strong> <span class="status-pill pill-success">In stock</span></td><td><strong>0</strong> <span class="status-pill pill-danger">Out</span></td></tr>
          </tbody>
        </table>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <span class="status-pill pill-success">In stock</span>
        <span class="status-pill pill-warning">Low</span>
        <span class="status-pill pill-danger">Out</span>
        <span class="status-pill pill-neutral">Discontinued</span>
        <span class="status-pill pill-info">Dead</span>
        <span class="status-pill pill-warning">Reorder</span>
      </div>`
  },

  /* ==================== M4: BARCODE & LABELS ==================== */
  "M4-S01": {
    group: "products",
    breadcrumb: "Barcode and Labels > Barcode Management",
    title: "Barcode Management",
    subtitle: "Variant ke barcodes dekhna aur add/replace karna",
    roles: "Storekeeper, Manager",
    perm: "barcode.view, barcode.manage",
    actions: `<button class="btn" onclick="toast('Scan supplier barcode')">Add supplier barcode (scan)</button><button class="btn btn-primary" onclick="toast('Internal Code-128 generated')">Generate internal barcode</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search SKU or barcode..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Type: All</option><option>Supplier EAN-13</option><option>Internal Code-128</option></select>
        <select class="select filter-select"><option>Status: All</option><option>Active</option><option>Inactive</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>SKU</th><th>Barcode Value</th><th>Type</th><th>Primary</th><th>Status</th><th>Created Date</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>K102-BLK-M</strong></td><td>8901234567890</td><td>Supplier EAN-13</td><td>No</td><td><span class="status-pill pill-success">Active</span></td><td>28-Nov-2026</td><td><button class="btn btn-sm">Set primary</button></td></tr>
            <tr><td><strong>K102-BLK-M</strong></td><td>CS000012345</td><td>Internal Code-128</td><td>Yes</td><td><span class="status-pill pill-success">Active</span></td><td>28-Nov-2026</td><td><button class="btn btn-sm">Deactivate</button></td></tr>
            <tr><td><strong>K102-NVY-M</strong></td><td>CS000012346</td><td>Internal Code-128</td><td>Yes</td><td><span class="status-pill pill-success">Active</span></td><td>28-Nov-2026</td><td><button class="btn btn-sm">Deactivate</button></td></tr>
            <tr><td><strong>T210-NVY-32</strong></td><td>8909876543210</td><td>Supplier EAN-13</td><td>Yes</td><td><span class="status-pill pill-success">Active</span></td><td>25-Nov-2026</td><td><button class="btn btn-sm">Deactivate</button></td></tr>
            <tr><td><strong>D018-MRN-F</strong></td><td>CS000009001</td><td>Internal Code-128</td><td>Yes</td><td><span class="status-pill pill-neutral">Inactive</span></td><td>10-Oct-2026</td><td><button class="btn btn-sm btn-primary">Activate</button></td></tr>
          </tbody>
        </table>
        <div class="table-footer"><span>Showing 1-5 of 128</span><span>Page 1 of 3</span></div>
      </div>`
  },

  "M4-S02": {
    group: "products",
    breadcrumb: "Barcode and Labels > Label Print",
    title: "Label Print",
    subtitle: "Labels bulk print ya reprint",
    roles: "Storekeeper, Manager",
    perm: "label.print",
    actions: `<button class="btn">Print test label</button><button class="btn">Add from GRN</button><button class="btn">Add by style</button><button class="btn btn-primary" onclick="toast('Sending 50 labels to TSC TE244')">Reprint</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Label settings</div>
            <div class="grid-3">
              <div class="form-group"><label class="form-label">Template</label><input class="input" value="40x25" /></div>
              <div class="form-group"><label class="form-label">Printer</label><input class="input" value="TSC TE244" /></div>
              <div class="form-group"><label class="form-label">DPI</label><input class="input" value="203" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>SKU</th><th>Style</th><th>Size</th><th class="num">Copies</th></tr></thead>
              <tbody>
                <tr><td><strong>K102-BLK-S</strong></td><td>Embroidered Lawn Kurti</td><td>S</td><td class="num">10</td></tr>
                <tr><td><strong>K102-BLK-M</strong></td><td>Embroidered Lawn Kurti</td><td>M</td><td class="num">20</td></tr>
                <tr><td><strong>K102-NVY-M</strong></td><td>Embroidered Lawn Kurti</td><td>M</td><td class="num">20</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Preview</div>
          <div class="thermal-receipt" style="text-align:center;">
            <strong>K102-BLK-M</strong><br />
            PKR 3,500 &nbsp;|&nbsp; Size M<br /><br />
            <div style="letter-spacing:3px;font-weight:800;">|||| || |||| ||| ||||</div>
            <div style="font-size:11px;margin-top:4px;">Code-128: CS000012345</div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;">
            <button class="btn">Cancel</button>
            <button class="btn btn-primary" onclick="toast('Printing labels...')">Print</button>
          </div>
        </div>
      </div>`
  },

  "M4-S03": {
    group: "products",
    breadcrumb: "Barcode and Labels > Scan Exceptions Log",
    title: "Scan Exceptions Log",
    subtitle: "Unknown/duplicate barcode scans ka review",
    roles: "Manager, Auditor (read-only)",
    perm: "barcode.exceptions.view",
    actions: `<button class="btn">Export</button><button class="btn btn-primary" onclick="toast('Link barcode to variant modal')">Link barcode to variant</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search barcode..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Exception type: All</option><option>Unknown barcode</option><option>Duplicate scan</option></select>
        <select class="select filter-select"><option>Device: All</option><option>POS-Counter-1</option><option>POS-Counter-2</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Time</th><th>Barcode</th><th>Device</th><th>User</th><th>Exception Type</th><th>Resolution Note</th></tr></thead>
          <tbody>
            <tr><td>02-Dec 09:41</td><td>8905551112223</td><td>POS-Counter-1</td><td>Ali Raza</td><td><span class="status-pill pill-danger">Unknown barcode</span></td><td>Not resolved</td></tr>
            <tr><td>02-Dec 09:12</td><td>CS000012345</td><td>POS-Counter-2</td><td>Bilal Ahmed</td><td><span class="status-pill pill-warning">Duplicate scan</span></td><td>Customer scanned twice</td></tr>
            <tr><td>01-Dec 18:02</td><td>8907778889990</td><td>POS-Counter-1</td><td>Ali Raza</td><td><span class="status-pill pill-danger">Unknown barcode</span></td><td>Linked to K108-NVY-L</td></tr>
            <tr><td>01-Dec 14:33</td><td>CS000099999</td><td>Office-PC</td><td>Hira Malik</td><td><span class="status-pill pill-neutral">Inactive barcode</span></td><td>Replaced label</td></tr>
          </tbody>
        </table>
      </div>`
  },

  /* ==================== M5: SUPPLIERS ==================== */
  "M5-S01": {
    group: "suppliers",
    breadcrumb: "Suppliers > Suppliers List",
    title: "Suppliers List",
    subtitle: "Suppliers dhoondna, balance aur status dekhna",
    roles: "Manager, Accountant, Owner, Storekeeper (read)",
    perm: "supplier.view, supplier.create",
    actions: `<button class="btn">Export</button><button class="btn btn-primary" onclick="navigateTo('M5-S02')">+ New Supplier</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search code, name or phone..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Category: All</option><option>Fabric</option><option>Accessories</option><option>Ready-made</option></select>
        <select class="select filter-select"><option>Status: All</option><option>Active</option><option>Inactive</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Code</th><th>Name</th><th>Category</th><th>Phone</th><th>Payment Terms</th><th class="num">Balance Payable</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>SUP-0001</strong></td><td>Noor Fabrics</td><td>Fabric</td><td>0300-1112223</td><td>Net 30</td><td class="num">125,000.00</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm" onclick="navigateTo('M5-S02')">Edit</button> <button class="btn btn-sm" onclick="navigateTo('M5-S02')">View</button></td></tr>
            <tr><td><strong>SUP-0002</strong></td><td>Ayesha Traders</td><td>Accessories</td><td>0301-2223334</td><td>Cash</td><td class="num">0.00</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm" onclick="navigateTo('M5-S02')">Edit</button> <button class="btn btn-sm">View</button></td></tr>
            <tr><td><strong>SUP-0003</strong></td><td>Hassan Textiles</td><td>Fabric</td><td>0302-3334445</td><td>Net 15</td><td class="num">48,500.00</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
            <tr><td><strong>SUP-0004</strong></td><td>Zara Wholesale</td><td>Ready-made</td><td>0303-4445556</td><td>Net 45</td><td class="num">310,200.00</td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
            <tr><td><strong>SUP-0005</strong></td><td>Bilal Garments</td><td>Ready-made</td><td>0304-5556667</td><td>Net 30</td><td class="num">0.00</td><td><span class="status-pill pill-neutral">Inactive</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M5-S02": {
    group: "suppliers",
    breadcrumb: "Suppliers > Supplier Profile and Form",
    title: "Supplier Profile and Form",
    subtitle: "Supplier ka master data, contacts, bank, ledger, scorecard",
    roles: "Manager, Accountant",
    perm: "supplier.edit, supplier.bank.view",
    actions: `<button class="btn">Add contact</button><button class="btn">Add bank account</button><button class="btn btn-primary" onclick="toast('Supplier saved')">Save</button>`,
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Details</button>
        <button class="tab-btn">Contacts</button>
        <button class="tab-btn">Bank</button>
        <button class="tab-btn" onclick="navigateTo('M7-S03')">Ledger</button>
        <button class="tab-btn">Scorecard</button>
      </div>
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Details</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Name</label><input class="input" value="Noor Fabrics" /></div>
              <div class="form-group"><label class="form-label">Category</label><input class="input" value="Fabric" /></div>
              <div class="form-group"><label class="form-label">Phone</label><input class="input" value="0300-1112223" /></div>
              <div class="form-group"><label class="form-label">Payment terms</label><input class="input" value="Net 30" /></div>
              <div class="form-group"><label class="form-label">Credit limit</label><input class="input" value="0.00" /></div>
              <div class="form-group"><label class="form-label">Opening balance</label><input class="input" value="0.00" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Name</th><th>Phone</th><th>Role</th></tr></thead>
              <tbody>
                <tr><td><strong>Imran Noor</strong></td><td>0300-1112223</td><td>Owner</td></tr>
                <tr><td><strong>Sadia Noor</strong></td><td>0300-9998887</td><td>Accounts</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <div class="card">
            <div class="card-title">Bank account</div>
            <div><strong>HBL ****-4521</strong></div>
            <div style="font-size:12.5px;color:var(--text-secondary);">Title: Noor Fabrics</div>
            <div style="font-size:11.5px;color:var(--warning-text);margin-top:6px;">Reveal account needs permission</div>
          </div>
          <div class="card">
            <div class="card-title">Scorecard <span class="status-pill pill-success">Good</span></div>
            <div style="font-size:13px;line-height:1.7;">
              On-time delivery: <strong>92 percent</strong><br />
              Return rate: <strong>3 percent</strong><br />
              Price changes: <strong>2 this year</strong>
            </div>
          </div>
        </div>
      </div>`
  },

  /* ==================== M6: CUSTOMERS ==================== */
  "M6-S01": {
    group: "customers",
    breadcrumb: "Customers > Customers List",
    title: "Customers List",
    subtitle: "Customers dhoondna, receivable aur loyalty dekhna",
    roles: "Manager, Cashier (search only), Accountant, Owner",
    perm: "customer.view, customer.create",
    actions: `<button class="btn">Export</button><button class="btn btn-primary" onclick="navigateTo('M6-S02')">+ New Customer</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search code, name or phone..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Type: All</option><option>Retail</option><option>Wholesale</option></select>
        <select class="select filter-select"><option>Status: All</option><option>Active</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Code</th><th>Name</th><th>Phone</th><th>Type</th><th class="num">Credit Limit</th><th class="num">Receivable Balance</th><th class="num">Loyalty Points</th><th class="num">Store Credit</th><th>Last Purchase</th></tr></thead>
          <tbody>
            <tr style="cursor:pointer;" onclick="navigateTo('M6-S02')"><td><strong>CUS-00001</strong></td><td>Sana Khan</td><td>0300-1234567</td><td>Retail</td><td class="num">0.00</td><td class="num">0.00</td><td class="num">240</td><td class="num">500.00</td><td>02-Dec-2026</td></tr>
            <tr><td><strong>CUS-00002</strong></td><td>Hira Malik</td><td>0301-2345678</td><td>Retail</td><td class="num">0.00</td><td class="num">0.00</td><td class="num">80</td><td class="num">0.00</td><td>30-Nov-2026</td></tr>
            <tr><td><strong>CUS-00003</strong></td><td>Noor Boutique</td><td>0302-3456789</td><td>Wholesale</td><td class="num">200,000.00</td><td class="num">45,000.00</td><td class="num">0</td><td class="num">0.00</td><td>01-Dec-2026</td></tr>
            <tr><td><strong>CUS-00004</strong></td><td>Bilal Ahmed</td><td>0303-4567890</td><td>Retail</td><td class="num">0.00</td><td class="num">0.00</td><td class="num">12</td><td class="num">0.00</td><td>25-Nov-2026</td></tr>
            <tr><td><strong>CUS-00005</strong></td><td>Zara Fashion</td><td>0304-5678901</td><td>Wholesale</td><td class="num">150,000.00</td><td class="num">0.00</td><td class="num">0</td><td class="num">2,000.00</td><td>20-Nov-2026</td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M6-S02": {
    group: "customers",
    breadcrumb: "Customers > Customer Profile and Form",
    title: "Customer Profile and Form",
    subtitle: "Customer data, ledger, loyalty, store credit, receipts",
    roles: "Manager, Accountant (Cashier: quick-add)",
    perm: "customer.edit, customer.payment.receive",
    actions: `<button class="btn">Receive payment</button><button class="btn">Adjust store credit</button><button class="btn btn-primary" onclick="toast('Customer profile saved')">Save</button>`,
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Details</button>
        <button class="tab-btn" onclick="navigateTo('M7-S03')">Ledger</button>
        <button class="tab-btn">Loyalty</button>
        <button class="tab-btn">Store credit</button>
        <button class="tab-btn">Receipts</button>
      </div>
      <div class="split-layout-wide">
        <div class="card">
          <div class="card-title">Details</div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Name</label><input class="input" value="Sana Khan" /></div>
            <div class="form-group"><label class="form-label">Type</label><select class="select"><option>Retail</option><option>Wholesale</option></select></div>
            <div class="form-group"><label class="form-label">Phone *</label><input class="input" value="0300-1234567" /></div>
            <div class="form-group"><label class="form-label">WhatsApp</label><input class="input" value="0300-1234567" /></div>
            <div class="form-group"><label class="form-label">Credit limit</label><input class="input" value="0.00" /></div>
            <div class="form-group"><label class="form-label">Opening balance</label><input class="input" value="0.00" /></div>
          </div>
        </div>
        <div>
          <div class="card">
            <div class="card-title">Customer intelligence</div>
            <div style="font-size:13px;line-height:1.75;">
              Last purchase: <strong>02-Dec-2026</strong><br />
              Favorite size: <strong>M</strong><br />
              Favorite color: <strong>Navy</strong><br />
              Returns: <strong>1 in 12 months</strong>
            </div>
          </div>
          <div class="card">
            <div class="card-title">Balances</div>
            <div style="font-size:13px;line-height:1.75;">
              Receivable: <strong>PKR 0.00</strong><br />
              Store credit: <strong>PKR 500.00</strong><br />
              Loyalty: <strong>240 points</strong>
            </div>
          </div>
        </div>
      </div>`
  },

  /* ==================== M7: FINANCE & LEDGER ==================== */
  "M7-S01": {
    group: "finance",
    breadcrumb: "Finance and Ledger > Chart of Accounts",
    title: "Chart of Accounts",
    subtitle: "Accounts ka tree dekhna aur naye banana",
    roles: "Accountant, Owner, Auditor (read)",
    perm: "finance.account.view, finance.account.manage",
    actions: `<button class="btn">Edit</button><button class="btn btn-primary">+ New account</button>`,
    render: () => `
      <div class="split-layout">
        <div class="card" style="padding:0;overflow:hidden;">
          <div class="tree-row"><span><strong>1000 Assets</strong></span><span>2,450,000</span></div>
          <div class="tree-row selected" style="padding-left:24px;"><span>1010 Cash in Hand</span><span>48,250</span></div>
          <div class="tree-row" style="padding-left:24px;"><span>1020 Bank</span><span>540,000</span></div>
          <div class="tree-row" style="padding-left:24px;"><span>1100 Inventory</span><span>1,320,000</span></div>
          <div class="tree-row" style="padding-left:24px;"><span>1200 Receivables</span><span>45,000</span></div>
          <div class="tree-row"><span><strong>2000 Liabilities</strong></span><span>483,700</span></div>
          <div class="tree-row" style="padding-left:24px;"><span>2100 Supplier Payables</span><span>483,700</span></div>
          <div class="tree-row"><span><strong>4000 Revenue</strong></span><span>3,980,000</span></div>
          <div class="tree-row"><span><strong>5000 Expenses</strong></span><span>1,120,000</span></div>
        </div>
        <div class="card">
          <div class="card-title">Account <span class="status-pill pill-success">Active</span></div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Code</label><input class="input" value="1010" /></div>
            <div class="form-group"><label class="form-label">Name *</label><input class="input" value="Cash in Hand" /></div>
            <div class="form-group"><label class="form-label">Type</label><input class="input" value="Asset" /></div>
            <div class="form-group"><label class="form-label">Parent</label><input class="input" value="1000 Assets" /></div>
            <div class="form-group"><label class="form-label">System key</label><input class="input" value="CASH" /></div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;">
            <button class="btn btn-danger-outline">Deactivate</button>
            <button class="btn btn-primary" onclick="toast('Account saved')">Save</button>
          </div>
        </div>
      </div>`
  },

  "M7-S02": {
    group: "finance",
    breadcrumb: "Finance and Ledger > Voucher / Journal Entry",
    title: "Voucher / Journal Entry",
    subtitle: "Manual vouchers aur reversal",
    roles: "Accountant, Owner",
    perm: "finance.voucher.create, finance.voucher.post",
    actions: `<button class="btn">Save draft</button><button class="btn">Add line</button><button class="btn btn-primary" onclick="toast('Voucher JV-00045 posted')">Post</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Voucher</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Voucher type</label><select class="select"><option>Journal</option><option>Payment</option><option>Receipt</option></select></div>
              <div class="form-group"><label class="form-label">No.</label><input class="input" value="JV-00045" readonly /></div>
              <div class="form-group"><label class="form-label">Date</label><input class="input" value="05-Dec-2026" /></div>
              <div class="form-group"><label class="form-label">Reference doc</label><input class="input" placeholder="Enter reference doc" /></div>
              <div class="form-group full"><label class="form-label">Narration</label><input class="input" placeholder="Enter narration" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Account</th><th>Party</th><th class="num">Debit</th><th class="num">Credit</th><th>Memo</th></tr></thead>
              <tbody>
                <tr><td><strong>5010 Rent Expense</strong></td><td>—</td><td class="num">25,000.00</td><td class="num">0.00</td><td>Dec rent</td></tr>
                <tr><td><strong>1010 Cash in Hand</strong></td><td>—</td><td class="num">0.00</td><td class="num">25,000.00</td><td>Dec rent</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <div class="card">
            <div class="card-title">Status <span class="status-pill pill-warning">Draft</span></div>
            <p style="font-size:13px;color:var(--text-secondary);">Not posted yet</p>
          </div>
          <div class="card">
            <div class="card-title">Totals <span class="status-pill pill-success">Balanced</span></div>
            <div style="font-size:13.5px;line-height:1.8;">
              Debit: <strong>25,000.00</strong><br />
              Credit: <strong>25,000.00</strong>
            </div>
          </div>
        </div>
      </div>`
  },

  "M7-S03": {
    group: "finance",
    breadcrumb: "Finance and Ledger > Ledger (Account / Supplier / Customer)",
    title: "Ledger (Account / Supplier / Customer)",
    subtitle: "Kisi account ya party ki running balance history",
    roles: "Accountant, Manager (party), Owner, Auditor",
    perm: "finance.ledger.view",
    actions: `<button class="btn">Export Excel</button><button class="btn">Print</button>`,
    render: () => `
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">Opening balance</div><div class="kpi-value">PKR 120,000</div></div>
        <div class="kpi-card"><div class="kpi-label">Debit</div><div class="kpi-value">PKR 45,000</div></div>
        <div class="kpi-card"><div class="kpi-label">Credit</div><div class="kpi-value">PKR 30,000</div></div>
        <div class="kpi-card"><div class="kpi-label">Closing balance</div><div class="kpi-value">PKR 135,000</div></div>
      </div>
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search voucher or narration..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Account: 1010 Cash in Hand</option><option>Noor Fabrics</option><option>Noor Boutique</option></select>
        <select class="select filter-select"><option>Date range: Dec 2026</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Date</th><th>Voucher No.</th><th>Narration</th><th class="num">Debit</th><th class="num">Credit</th><th class="num">Running Balance</th></tr></thead>
          <tbody>
            <tr><td>01-Dec-2026</td><td>SV-00812</td><td>Sale receipt D01-000120</td><td class="num">12,500.00</td><td class="num">0.00</td><td class="num">132,500.00</td></tr>
            <tr><td>01-Dec-2026</td><td>PV-00091</td><td>Supplier payment Noor Fabrics</td><td class="num">0.00</td><td class="num">30,000.00</td><td class="num">102,500.00</td></tr>
            <tr><td>02-Dec-2026</td><td>SV-00830</td><td>Sale receipt D01-000124</td><td class="num">11,200.00</td><td class="num">0.00</td><td class="num">113,700.00</td></tr>
            <tr><td>03-Dec-2026</td><td>RV-00014</td><td>Customer receipt Noor Boutique</td><td class="num">21,300.00</td><td class="num">0.00</td><td class="num">135,000.00</td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M7-S04": {
    group: "finance",
    breadcrumb: "Finance and Ledger > Trial Balance, Periods and Year Close",
    title: "Trial Balance, Periods and Year Close",
    subtitle: "Trial balance dekhna, periods lock karna",
    roles: "Accountant, Owner",
    perm: "finance.period.view, finance.period.close",
    actions: `<button class="btn">Export</button><button class="btn btn-primary" onclick="toast('Period lock confirmation required')">Close period</button>`,
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Trial balance</button>
        <button class="tab-btn">Periods</button>
        <button class="tab-btn">Year close</button>
      </div>
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">Total debit</div><div class="kpi-value">PKR 6,918,700</div></div>
        <div class="kpi-card"><div class="kpi-label">Total credit</div><div class="kpi-value">PKR 6,918,700</div></div>
        <div class="kpi-card"><div class="kpi-label">Difference</div><div class="kpi-value" style="color:var(--success-text);">PKR 0</div></div>
        <div class="kpi-card"><div class="kpi-label">Period</div><div class="kpi-value" style="font-size:17px;">Nov 2026 (open)</div></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Account</th><th class="num">Debit</th><th class="num">Credit</th></tr></thead>
          <tbody>
            <tr><td><strong>1010 Cash in Hand</strong></td><td class="num">48,250.00</td><td class="num">0.00</td></tr>
            <tr><td><strong>1020 Bank</strong></td><td class="num">540,000.00</td><td class="num">0.00</td></tr>
            <tr><td><strong>1100 Inventory</strong></td><td class="num">1,320,000.00</td><td class="num">0.00</td></tr>
            <tr><td><strong>2100 Supplier Payables</strong></td><td class="num">0.00</td><td class="num">483,700.00</td></tr>
            <tr><td><strong>4000 Revenue</strong></td><td class="num">0.00</td><td class="num">3,980,000.00</td></tr>
          </tbody>
        </table>
      </div>`
  },

  /* ==================== M8: INVENTORY ==================== */
  "M8-S01": {
    group: "inventory",
    breadcrumb: "Inventory > Stock Overview",
    title: "Stock Overview",
    subtitle: "Branch-wise current stock, low/out/dead stock",
    roles: "Manager, Storekeeper, Owner, Auditor",
    perm: "inventory.view",
    actions: `<button class="btn">Export</button><button class="btn" onclick="navigateTo('M8-S02')">Movement history</button><button class="btn btn-primary" onclick="navigateTo('M9-S01')">Create reorder PO</button>`,
    render: () => `
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">Total units</div><div class="kpi-value">12,480</div></div>
        <div class="kpi-card"><div class="kpi-label">Low stock</div><div class="kpi-value" style="color:var(--warning-text);">34</div></div>
        <div class="kpi-card"><div class="kpi-label">Out of stock</div><div class="kpi-value" style="color:var(--danger-text);">12</div></div>
        <div class="kpi-card"><div class="kpi-label">Dead stock</div><div class="kpi-value">86</div></div>
      </div>
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search SKU or style..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Branch: Main</option><option>Johar</option></select>
        <select class="select filter-select"><option>Category: All</option><option>Kurti</option></select>
        <select class="select filter-select"><option>Status: All</option><option>Healthy</option><option>Low</option><option>Out</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>SKU</th><th>Style</th><th>Color</th><th>Size</th><th class="num">Qty</th><th class="num">Reserved</th><th class="num">Reorder Level</th><th>Status</th><th class="num">Value</th></tr></thead>
          <tbody>
            <tr><td><strong>K102-BLK-M</strong></td><td>Lawn Kurti</td><td>Black</td><td>M</td><td class="num">10</td><td class="num">0</td><td class="num">5</td><td><span class="status-pill pill-success">Healthy</span></td><td class="num">21,000.00</td></tr>
            <tr><td><strong>K102-BLK-XL</strong></td><td>Lawn Kurti</td><td>Black</td><td>XL</td><td class="num">3</td><td class="num">0</td><td class="num">5</td><td><span class="status-pill pill-warning">Low</span></td><td class="num">6,300.00</td></tr>
            <tr><td><strong>K102-MRN-XL</strong></td><td>Lawn Kurti</td><td>Maroon</td><td>XL</td><td class="num">0</td><td class="num">0</td><td class="num">5</td><td><span class="status-pill pill-danger">Out</span></td><td class="num">0.00</td></tr>
            <tr><td><strong>S044-GRY-F</strong></td><td>Khaddar Shawl</td><td>Grey</td><td>Free</td><td class="num">14</td><td class="num">0</td><td class="num">0</td><td><span class="status-pill pill-info">Dead</span></td><td class="num">18,200.00</td></tr>
            <tr><td><strong>T210-NVY-32</strong></td><td>Cotton Trouser</td><td>Navy</td><td>32</td><td class="num">4</td><td class="num">1</td><td class="num">8</td><td><span class="status-pill pill-warning">Reorder</span></td><td class="num">8,800.00</td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M8-S02": {
    group: "inventory",
    breadcrumb: "Inventory > Stock Movement History",
    title: "Stock Movement History",
    subtitle: "Har stock movement ka record reference document ke saath",
    roles: "Manager, Storekeeper, Auditor",
    perm: "inventory.movement.view",
    actions: `<button class="btn">Export</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search variant or document..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Movement type: All</option><option>Sale</option><option>GRN receive</option><option>Damage</option></select>
        <select class="select filter-select"><option>Branch: All</option><option>Main</option><option>Johar</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Date/Time</th><th>Variant</th><th>Movement Type</th><th class="num">Qty</th><th>Branch</th><th>Reference Document</th><th>User</th></tr></thead>
          <tbody>
            <tr><td>02-Dec 09:41</td><td><strong>K102-BLK-M</strong></td><td>Sale</td><td class="num" style="color:var(--danger-text);">-1</td><td>Main</td><td>D01-000124</td><td>Ali Raza</td></tr>
            <tr><td>02-Dec 08:30</td><td><strong>K102-BLK-M</strong></td><td>GRN receive</td><td class="num" style="color:var(--success-text);">+20</td><td>Main</td><td>GRN-00118</td><td>Hira Malik</td></tr>
            <tr><td>01-Dec 17:12</td><td><strong>S044-GRY-F</strong></td><td>Damage</td><td class="num" style="color:var(--danger-text);">-2</td><td>Johar</td><td>ADJ-00031</td><td>Hira Malik</td></tr>
            <tr><td>01-Dec 15:00</td><td><strong>T210-NVY-32</strong></td><td>Transfer out</td><td class="num">-6</td><td>Main</td><td>TR-00022</td><td>Hira Malik</td></tr>
            <tr><td>01-Dec 11:20</td><td><strong>K108-NVY-L</strong></td><td>Return in</td><td class="num" style="color:var(--success-text);">+1</td><td>Main</td><td>RET-00009</td><td>Ali Raza</td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M8-S03": {
    group: "inventory",
    breadcrumb: "Inventory > Stock Transfer",
    title: "Stock Transfer",
    subtitle: "Branch se branch stock bhejna, dono taraf confirm",
    roles: "Storekeeper, Manager (approve)",
    perm: "inventory.transfer.create, inventory.transfer.receive",
    actions: `<button class="btn">Add item (scan)</button><button class="btn btn-primary" onclick="toast('Transfer sent to Johar Town')">Send</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Transfer</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">From branch</label><input class="input" value="Main Branch" readonly /></div>
              <div class="form-group"><label class="form-label">To branch *</label><select class="select"><option>Johar Town</option><option>Outlet Store</option></select></div>
              <div class="form-group full"><label class="form-label">Note</label><input class="input" placeholder="Enter note" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Variant</th><th class="num">Sent Qty</th><th class="num">Received Qty</th><th class="num">Variance</th></tr></thead>
              <tbody>
                <tr><td><strong>K102-BLK-M</strong></td><td class="num">6</td><td class="num">0</td><td class="num">0</td></tr>
                <tr><td><strong>K102-NVY-M</strong></td><td class="num">4</td><td class="num">0</td><td class="num">0</td></tr>
                <tr><td><strong>T210-NVY-32</strong></td><td class="num">6</td><td class="num">0</td><td class="num">0</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Flow <span class="status-pill pill-warning">Draft</span></div>
          <p style="font-size:13px;color:var(--text-secondary);">Draft &rarr; Sent &rarr; Received (both branches confirm)</p>
        </div>
      </div>`
  },

  "M8-S04": {
    group: "inventory",
    breadcrumb: "Inventory > Physical Stock Count",
    title: "Physical Stock Count",
    subtitle: "Scan karke ginti, variance dekhna, approval aur adjustment",
    roles: "Storekeeper (count), Manager (approve)",
    perm: "inventory.count.create, inventory.count.approve",
    actions: `<button class="btn">Scan</button><button class="btn">Finish count</button><button class="btn btn-primary" onclick="toast('Count submitted for Manager approval')">Submit for approval</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Session</div>
            <div class="grid-3">
              <div class="form-group"><label class="form-label">Session name</label><input class="input" value="Weekly count 05-Dec" /></div>
              <div class="form-group"><label class="form-label">Branch</label><input class="input" value="Main Branch" readonly /></div>
              <div class="form-group"><label class="form-label">Scope</label><input class="input" value="Category: Kurti" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Variant</th><th class="num">System Qty</th><th class="num">Counted Qty</th><th class="num">Variance</th><th>Reason</th></tr></thead>
              <tbody>
                <tr><td><strong>K102-BLK-M</strong></td><td class="num">10</td><td class="num">10</td><td class="num">0</td><td>—</td></tr>
                <tr><td><strong>K102-BLK-L</strong></td><td class="num">8</td><td class="num">7</td><td class="num" style="color:var(--danger-text);">-1</td><td>Not found</td></tr>
                <tr><td><strong>K102-NVY-S</strong></td><td class="num">4</td><td class="num">5</td><td class="num" style="color:var(--success-text);">+1</td><td>Wrong shelf</td></tr>
                <tr><td><strong>T210-NVY-32</strong></td><td class="num">4</td><td class="num">4</td><td class="num">0</td><td>—</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Progress <span class="status-pill pill-info">In progress</span></div>
          <div style="font-size:13.5px;line-height:1.8;">
            Scanned: <strong>120 of 340</strong><br />
            Variance lines: <strong>6</strong>
          </div>
        </div>
      </div>`
  },

  "M8-S05": {
    group: "inventory",
    breadcrumb: "Inventory > Stock Adjustment",
    title: "Stock Adjustment",
    subtitle: "Damage, theft/loss, manual adjustment reason aur approval ke saath",
    roles: "Storekeeper (request), Manager (approve)",
    perm: "inventory.adjust.create, inventory.adjust.approve",
    actions: `<button class="btn btn-primary" onclick="toast('Adjustment submitted for approval')">Submit for approval</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Adjustment</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Adjustment type</label><select class="select"><option>Damage</option><option>Theft / Loss</option><option>Manual count</option></select></div>
              <div class="form-group"><label class="form-label">Branch</label><input class="input" value="Main Branch" readonly /></div>
              <div class="form-group"><label class="form-label">Reason *</label><input class="input" placeholder="Enter reason" /></div>
              <div class="form-group"><label class="form-label">Attachment (photo)</label><input class="input" placeholder="Enter attachment (photo)" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Variant</th><th class="num">Qty</th><th>Reason</th></tr></thead>
              <tbody>
                <tr><td><strong>S044-GRY-F</strong></td><td class="num">-2</td><td>Moth damage</td></tr>
                <tr><td><strong>K102-BLK-S</strong></td><td class="num">-1</td><td>Torn seam</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Approval <span class="status-pill pill-warning">Pending approval</span></div>
          <p style="font-size:13px;color:var(--text-secondary);">Needs Manager approval before stock changes.</p>
        </div>
      </div>`
  },

  /* ==================== M9: PURCHASING ==================== */
  "M9-S01": {
    group: "purchasing",
    breadcrumb: "Purchasing > Purchase Order",
    title: "Purchase Order",
    subtitle: "Supplier ko order banana",
    roles: "Manager, Storekeeper (draft), Owner",
    perm: "purchase.po.create, purchase.po.approve",
    actions: `<button class="btn">Save draft</button><button class="btn">Print</button><button class="btn btn-primary" onclick="toast('PO-00231 Approved & Sent')">Approve and Send</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Order</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">PO no.</label><input class="input" value="PO-00231" readonly /></div>
              <div class="form-group"><label class="form-label">Date</label><input class="input" value="05-Dec-2026" /></div>
              <div class="form-group"><label class="form-label">Supplier *</label><select class="select"><option>Noor Fabrics</option><option>Hassan Textiles</option></select></div>
              <div class="form-group"><label class="form-label">Expected date</label><input class="input" value="12-Dec-2026" /></div>
              <div class="form-group"><label class="form-label">Branch *</label><input class="input" value="Main Branch" /></div>
              <div class="form-group"><label class="form-label">Note</label><input class="input" placeholder="Enter note" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Variant</th><th class="num">Qty</th><th class="num">Cost</th><th class="num">Line Total</th></tr></thead>
              <tbody>
                <tr><td><strong>K102-BLK-M</strong></td><td class="num">40</td><td class="num">2,100.00</td><td class="num">84,000.00</td></tr>
                <tr><td><strong>K102-NVY-M</strong></td><td class="num">30</td><td class="num">2,100.00</td><td class="num">63,000.00</td></tr>
                <tr><td><strong>K108-NVY-L</strong></td><td class="num">20</td><td class="num">1,800.00</td><td class="num">36,000.00</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Total <span class="status-pill pill-warning">Draft</span></div>
          <div style="font-size:14px;line-height:1.9;">
            Items: <strong>3</strong><br />
            Total: <strong>PKR 183,000.00</strong>
          </div>
        </div>
      </div>`
  },

  "M9-S02": {
    group: "purchasing",
    breadcrumb: "Purchasing > Goods Receipt (GRN)",
    title: "Goods Receipt (GRN)",
    subtitle: "Maal receive karna (scan se), stock increase",
    roles: "Storekeeper, Manager",
    perm: "purchase.grn.create",
    actions: `<button class="btn">Scan item</button><button class="btn">Print labels</button><button class="btn btn-primary" onclick="toast('GRN-00118 posted & stock increased')">Post GRN</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Receipt</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">GRN no.</label><input class="input" value="GRN-00118" readonly /></div>
              <div class="form-group"><label class="form-label">Supplier *</label><input class="input" value="Noor Fabrics" /></div>
              <div class="form-group"><label class="form-label">PO (optional)</label><input class="input" value="PO-00231" /></div>
              <div class="form-group"><label class="form-label">Date</label><input class="input" value="05-Dec-2026" /></div>
              <div class="form-group"><label class="form-label">Supplier lot</label><input class="input" placeholder="Enter supplier lot" /></div>
              <div class="form-group"><label class="form-label">Note</label><input class="input" placeholder="Enter note" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Variant</th><th class="num">Ordered</th><th class="num">Received</th><th class="num">Rejected</th><th class="num">Cost</th></tr></thead>
              <tbody>
                <tr><td><strong>K102-BLK-M</strong></td><td class="num">40</td><td class="num">38</td><td class="num" style="color:var(--danger-text);">2</td><td class="num">2,100.00</td></tr>
                <tr><td><strong>K102-NVY-M</strong></td><td class="num">30</td><td class="num">30</td><td class="num">0</td><td class="num">2,100.00</td></tr>
                <tr><td><strong>K108-NVY-L</strong></td><td class="num">20</td><td class="num">20</td><td class="num">0</td><td class="num">1,800.00</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Status <span class="status-pill pill-warning">Draft</span></div>
          <p style="font-size:13px;color:var(--text-secondary);">Scan items to receive. Stock increases on Post.</p>
        </div>
      </div>`
  },

  "M9-S03": {
    group: "purchasing",
    breadcrumb: "Purchasing > Supplier Invoice and Matching",
    title: "Supplier Invoice and Matching",
    subtitle: "Invoice enter karna, GRN se matching, landed cost",
    roles: "Accountant, Manager",
    perm: "purchase.invoice.create, purchase.invoice.approve",
    actions: `<button class="btn">Add charge</button><button class="btn btn-danger-outline">Reject</button><button class="btn btn-primary" onclick="toast('Supplier invoice approved')">Approve</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Invoice</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Invoice no.</label><input class="input" placeholder="Enter invoice no." /></div>
              <div class="form-group"><label class="form-label">Date</label><input class="input" value="05-Dec-2026" /></div>
              <div class="form-group"><label class="form-label">Due date</label><input class="input" value="04-Jan-2027" /></div>
              <div class="form-group"><label class="form-label">Supplier</label><input class="input" value="Noor Fabrics" /></div>
              <div class="form-group"><label class="form-label">GRN link</label><input class="input" value="GRN-00118" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Item</th><th class="num">Received Qty</th><th class="num">Invoiced Qty</th><th>Cost Variance</th></tr></thead>
              <tbody>
                <tr><td><strong>K102-BLK-M</strong></td><td class="num">38</td><td class="num">40</td><td><span class="status-pill pill-danger">2 pcs mismatch</span></td></tr>
                <tr><td><strong>K102-NVY-M</strong></td><td class="num">30</td><td class="num">30</td><td>0</td></tr>
                <tr><td><strong>K108-NVY-L</strong></td><td class="num">20</td><td class="num">20</td><td>0</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Charges <span class="status-pill pill-danger">Mismatch found</span></div>
          <div style="font-size:13.5px;line-height:1.85;">
            Freight: <strong>2,500.00</strong><br />
            Other: <strong>0.00</strong><br />
            Tax: <strong>0.00</strong><br />
            <hr style="margin:8px 0;border:none;border-top:1px solid var(--border);" />
            Total: <strong>PKR 185,500.00</strong>
          </div>
        </div>
      </div>`
  },

  "M9-S04": {
    group: "purchasing",
    breadcrumb: "Purchasing > Supplier Payment",
    title: "Supplier Payment",
    subtitle: "Supplier ko payment (partial/advance), approval ke saath",
    roles: "Accountant (create), Manager/Owner (approve)",
    perm: "purchase.payment.create, purchase.payment.approve",
    actions: `<button class="btn btn-primary" onclick="toast('Payment submitted for Owner approval')">Submit for approval</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Payment</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Supplier</label><input class="input" value="Noor Fabrics" /></div>
              <div class="form-group"><label class="form-label">Date</label><input class="input" value="05-Dec-2026" /></div>
              <div class="form-group"><label class="form-label">Bank account</label><input class="input" value="HBL ****4521" /></div>
              <div class="form-group"><label class="form-label">Method</label><input class="input" value="Bank" /></div>
              <div class="form-group"><label class="form-label">Amount *</label><input class="input" value="77,650.00" /></div>
              <div class="form-group"><label class="form-label">Reference</label><input class="input" placeholder="Enter reference" /></div>
              <div class="form-group"><label class="form-label">Advance amount</label><input class="input" value="0.00" /></div>
              <div class="form-group"><label class="form-label">Note</label><input class="input" placeholder="Enter note" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Invoice</th><th class="num">Due</th><th class="num">Allocated</th></tr></thead>
              <tbody>
                <tr><td><strong>INV-4410</strong></td><td class="num">98,200.00</td><td class="num">50,000.00</td></tr>
                <tr><td><strong>INV-4455</strong></td><td class="num">27,650.00</td><td class="num">27,650.00</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Approval <span class="status-pill pill-warning">Pending approval</span></div>
          <p style="font-size:13px;color:var(--text-secondary);">Above Manager limit: Owner approval needed.</p>
        </div>
      </div>`
  },

  "M9-S05": {
    group: "purchasing",
    breadcrumb: "Purchasing > Supplier Return",
    title: "Supplier Return",
    subtitle: "Kharab/ghalat maal supplier ko wapas",
    roles: "Storekeeper, Manager",
    perm: "purchase.return.create",
    actions: `<button class="btn">Save draft</button><button class="btn btn-primary" onclick="toast('Supplier return posted')">Post return</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div>
          <div class="card">
            <div class="card-title">Return</div>
            <div class="form-grid">
              <div class="form-group"><label class="form-label">Supplier *</label><input class="input" value="Noor Fabrics" /></div>
              <div class="form-group"><label class="form-label">GRN reference</label><input class="input" value="GRN-00118" /></div>
              <div class="form-group full"><label class="form-label">Credit note ref</label><input class="input" placeholder="Enter credit note ref" /></div>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px;">
            <table>
              <thead><tr><th>Variant</th><th class="num">Qty</th><th>Reason</th></tr></thead>
              <tbody>
                <tr><td><strong>K102-BLK-M</strong></td><td class="num">2</td><td>Torn fabric</td></tr>
                <tr><td><strong>K108-NVY-L</strong></td><td class="num">1</td><td>Wrong size</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card"><div class="card-title">Status <span class="status-pill pill-warning">Draft</span></div></div>
      </div>`
  },

  /* ==================== M10 & M11: POS TERMINAL, MODALS & RETURNS ==================== */
  "M10-S02": {
    group: "sales",
    fullscreen: true,
    render: (offline = false) => `
      <div class="pos-topbar">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <button class="btn btn-sm" onclick="navigateTo('M13-S01')">&larr; Back to ERP</button>
          <strong>ClotheStock POS</strong>
          <span style="opacity:0.85;font-size:13px;">Shift S-0412 &bull; Receipt ${offline ? "D01-OFF-000124" : "D01-000124"} &bull; Cashier: Ali Raza</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" onclick="openModal('M10-S01')">Open Shift (M10-S01)</button>
          <button class="btn btn-sm" onclick="openModal('M10-S04')">Hold F6</button>
          <button class="btn btn-sm" onclick="toast('Customer selector F8')">Customer F8</button>
          <button class="btn btn-sm" onclick="openModal('M11-S01')">Return / Exchange F9</button>
          <button class="btn btn-sm" onclick="openModal('M12-S03')">Close Shift</button>
          <span class="status-pill ${offline ? "pill-warning" : "pill-success"}">${offline ? "Offline" : "Online"}</span>
        </div>
      </div>
      ${offline ? `<div class="pos-offline-banner">Offline mode: sales save locally and sync later. Credit and store credit are disabled. Receipts show Pending sync.</div>` : ""}
      <div class="pos-workspace">
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <input class="input" style="margin-bottom:12px;font-size:15px;" placeholder="Scan barcode or search product (F3)..." />
            <div class="table-wrap">
              <table>
                <thead><tr><th>Item</th><th>Variant</th><th class="num">Qty</th><th class="num">Unit Price</th><th class="num">Discount</th><th class="num">Line Total</th></tr></thead>
                <tbody>
                  <tr><td><strong>Embroidered Lawn Kurti</strong></td><td>K102-Black-M</td><td class="num">1</td><td class="num">3,500.00</td><td class="num">0.00</td><td class="num">3,500.00</td></tr>
                  <tr><td><strong>Cotton Trouser</strong></td><td>T210-Navy-32</td><td class="num">2</td><td class="num">2,200.00</td><td class="num">200.00</td><td class="num">4,200.00</td></tr>
                  <tr><td><strong>Printed Dupatta</strong></td><td>D018-Maroon-Free</td><td class="num">1</td><td class="num">1,800.00</td><td class="num">0.00</td><td class="num">1,800.00</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div style="display:flex;gap:8px;margin-top:12px;">
            <button class="btn btn-sm">Discount</button>
            <button class="btn btn-sm btn-danger-outline">Clear cart</button>
            <button class="btn btn-sm">Remove line</button>
          </div>
        </div>
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="card-title">Customer <button class="btn btn-sm">Change customer F8</button></div>
            <div style="font-weight:700;margin-bottom:16px;">Walk-in customer</div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Subtotal</span><strong>9,500.00</strong></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Line discounts</span><strong>200.00</strong></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:14px;"><span>Tax (auto)</span><strong>1,700.00</strong></div>
            <div class="hero-amount-box">
              <div style="font-size:12px;color:var(--primary-text);font-weight:600;">Grand total</div>
              <div class="hero-amount-value">PKR 11,200.00</div>
            </div>
          </div>
          <button class="btn btn-primary" style="width:100%;padding:14px;font-size:16px;" onclick="openModal('M10-S03')">Pay F4</button>
        </div>
      </div>
      <div class="pos-shortcut-bar">
        <span><strong>F3</strong> Search</span>
        <span><strong>F4</strong> Pay</span>
        <span><strong>F6</strong> Hold</span>
        <span><strong>F8</strong> Customer</span>
        <span><strong>F9</strong> Return</span>
        <span><strong>Del</strong> Remove line</span>
      </div>`
  },

  "M15-S02": {
    group: "sync",
    fullscreen: true,
    render: () => SCREENS["M10-S02"].render(true)
  },

  "M10-S07": {
    group: "sales",
    fullscreen: true,
    render: () => SCREENS["M10-S02"].render(false)
  },

  "CD-01": {
    group: "sales",
    fullscreen: true,
    render: () => `
      <div style="max-width:720px;margin:40px auto;width:100%;padding:16px;">
        <div style="margin-bottom:12px;"><button class="btn btn-sm" onclick="navigateTo('M10-S02')">&larr; Back to POS</button></div>
        <div class="card" style="padding:28px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
            <strong style="font-size:18px;color:var(--primary);">ClotheStock</strong>
            <span class="status-pill pill-info">Customer Display — Active Bill</span>
          </div>
          <h2 style="margin-bottom:14px;">Your bill</h2>
          <div class="table-wrap" style="margin-bottom:16px;">
            <table>
              <tbody>
                <tr><td>Embroidered Lawn Kurti x1</td><td class="num"><strong>3,500.00</strong></td></tr>
                <tr><td>Cotton Trouser x2</td><td class="num"><strong>4,200.00</strong></td></tr>
                <tr><td>Printed Dupatta x1</td><td class="num"><strong>1,800.00</strong></td></tr>
              </tbody>
            </table>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Subtotal</span><span>9,500.00</span></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Discount</span><span>200.00</span></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:14px;"><span>Tax</span><span>1,700.00</span></div>
          <div class="hero-amount-box" style="display:flex;justify-content:space-between;align-items:center;">
            <strong>Total</strong>
            <span class="hero-amount-value">PKR 11,200.00</span>
          </div>
          <div class="notice-banner notice-info" style="text-align:center;">Winter Sale: 10 percent off on all lawn suits</div>
        </div>
      </div>`
  },

  "CD-02": {
    group: "sales",
    fullscreen: true,
    render: () => `
      <div style="max-width:720px;margin:40px auto;width:100%;padding:16px;">
        <div style="margin-bottom:12px;"><button class="btn btn-sm" onclick="navigateTo('M10-S02')">&larr; Back to POS</button></div>
        <div class="card" style="padding:28px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
            <strong style="font-size:18px;color:var(--primary);">ClotheStock</strong>
            <span class="status-pill pill-success">Customer Display — Completed</span>
          </div>
          <h2 style="margin-bottom:14px;">Thank you</h2>
          <div class="hero-amount-box" style="display:flex;justify-content:space-between;align-items:center;">
            <strong>Change due</strong>
            <span class="hero-amount-value">PKR 800.00</span>
          </div>
          <div class="notice-banner notice-info" style="text-align:center;">Thank you for shopping with us. Visit again!</div>
        </div>
      </div>`
  },

  "M11-S04": {
    group: "returns",
    breadcrumb: "Returns and Exchange > Return Approval",
    title: "Return Approval",
    subtitle: "Window/limit se bahar ya sensitive returns ki approval",
    roles: "Manager, Owner",
    perm: "approval.decide",
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Pending (2)</button>
        <button class="tab-btn">History</button>
      </div>
      <div class="split-layout">
        <div class="list-stack">
          <div class="select-card active">
            <div style="display:flex;justify-content:space-between;"><strong>Return D01-000041</strong><span class="status-pill pill-warning">Pending</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Ali Raza &bull; PKR 3,500 &bull; Window over</div>
          </div>
          <div class="select-card">
            <div style="display:flex;justify-content:space-between;"><strong>Return D01-000098</strong><span class="status-pill pill-warning">Pending</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Bilal Ahmed &bull; PKR 5,600 &bull; Over limit</div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Return detail <span class="status-pill pill-warning">Pending</span></div>
          <div class="form-grid">
            <div><span class="kpi-label">Receipt no.</span><div><strong>D01-000041</strong></div></div>
            <div><span class="kpi-label">Customer</span><div><strong>Sana Khan</strong></div></div>
            <div><span class="kpi-label">Items</span><div><strong>Lawn Kurti K102-BLK-M x1</strong></div></div>
            <div><span class="kpi-label">Refund amount</span><div><strong>PKR 3,500.00</strong></div></div>
            <div><span class="kpi-label">Exception</span><div><span class="status-pill pill-danger">Return window over (18 days)</span></div></div>
            <div><span class="kpi-label">Reason</span><div>Customer says size is wrong, tag still attached</div></div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px;">
            <button class="btn btn-danger-outline" onclick="toast('Return rejected')">Reject</button>
            <button class="btn btn-primary" onclick="toast('Return approved')">Approve</button>
          </div>
        </div>
      </div>`
  },

  "M11-S05": {
    group: "returns",
    breadcrumb: "Returns and Exchange > Returns History and Return Receipt",
    title: "Returns History and Return Receipt",
    subtitle: "Returns ki list, return receipt reprint aur return report",
    roles: "Manager, Accountant, Auditor (read)",
    perm: "pos.return.view, pos.receipt.reprint",
    actions: `<button class="btn">Export</button><button class="btn btn-primary" onclick="openModal('M11-S01')">+ New Return Lookup</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search return or receipt no..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Date range: All</option></select>
        <select class="select filter-select"><option>Branch: All</option><option>Main</option></select>
        <select class="select filter-select"><option>Reason: All</option><option>Wrong size</option><option>Quality</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Return No.</th><th>Date</th><th>Original Receipt</th><th>Customer</th><th>Refund Method</th><th class="num">Amount</th><th>Reason</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><strong>RET-00012</strong></td><td>02-Dec-2026</td><td>D01-000110</td><td>Sana Khan</td><td>Cash</td><td class="num">3,500.00</td><td>Wrong size</td><td><span class="status-pill pill-success">Completed</span></td></tr>
            <tr><td><strong>RET-00011</strong></td><td>01-Dec-2026</td><td>D01-000098</td><td>Bilal Ahmed</td><td>Store credit</td><td class="num">5,600.00</td><td>Quality</td><td><span class="status-pill pill-success">Completed</span></td></tr>
            <tr><td><strong>RET-00010</strong></td><td>30-Nov-2026</td><td>D01-000090</td><td>Walk-in</td><td>Cash</td><td class="num">1,800.00</td><td>Color mismatch</td><td><span class="status-pill pill-success">Completed</span></td></tr>
            <tr><td><strong>RET-00009</strong></td><td>29-Nov-2026</td><td>D01-000041</td><td>Hira Malik</td><td>Card reversal</td><td class="num">3,500.00</td><td>Changed mind</td><td><span class="status-pill pill-warning">Pending</span></td></tr>
            <tr><td><strong>RET-00008</strong></td><td>28-Nov-2026</td><td>D01-000030</td><td>Noor Boutique</td><td>Receivable</td><td class="num">9,000.00</td><td>Damaged</td><td><span class="status-pill pill-danger">Rejected</span></td></tr>
          </tbody>
        </table>
      </div>`
  },

  /* ==================== M12: EXPENSES & CASH ==================== */
  "M12-S01": {
    group: "money",
    breadcrumb: "Expenses and Cash > Expense Entry",
    title: "Expense Entry",
    subtitle: "Kharcha record karna, receipt photo ke saath, approval agar limit se upar",
    roles: "Cashier (petty), Manager, Owner, Accountant",
    perm: "expense.create, expense.approve",
    actions: `<button class="btn">Attach photo</button><button class="btn btn-primary" onclick="toast('Expense PKR 4,500 saved')">Save</button>`,
    render: () => `
      <div class="split-layout-wide">
        <div class="card">
          <div class="card-title">Expense</div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Date *</label><input class="input" value="05-Dec-2026" /></div>
            <div class="form-group"><label class="form-label">Category *</label><select class="select"><option>Shop supplies</option><option>Utilities</option><option>Tea &amp; Hospitality</option></select></div>
            <div class="form-group"><label class="form-label">Amount *</label><input class="input" value="4,500.00" /></div>
            <div class="form-group"><label class="form-label">Paid to</label><input class="input" placeholder="Enter paid to" /></div>
            <div class="form-group"><label class="form-label">Paid from *</label><select class="select"><option>Petty Cash</option><option>Cash in Hand</option><option>HBL Bank</option></select></div>
            <div class="form-group"><label class="form-label">Branch</label><input class="input" value="Main Branch" readonly /></div>
            <div class="form-group full"><label class="form-label">Description</label><input class="input" placeholder="Enter description" /></div>
          </div>
        </div>
        <div>
          <div class="card">
            <div class="card-title">Approval <span class="status-pill pill-success">No approval needed</span></div>
            <p style="font-size:13px;color:var(--text-secondary);">Amount is within Manager limit.</p>
          </div>
          <div class="card">
            <div class="card-title">Receipt photo</div>
            <p style="font-size:13px;color:var(--text-muted);">No photo attached</p>
          </div>
        </div>
      </div>`
  },

  "M12-S02": {
    group: "money",
    breadcrumb: "Expenses and Cash > Cash Movements",
    title: "Cash Movements",
    subtitle: "Bank deposit/withdrawal, petty cash top-up, owner capital/drawings",
    roles: "Accountant, Manager, Owner",
    perm: "cash.movement.create",
    actions: `<button class="btn">Export</button><button class="btn btn-primary">+ New movement</button>`,
    render: () => `
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search reference..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Type: All</option><option>Bank deposit</option><option>Bank withdrawal</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Date</th><th>Type</th><th>From Account</th><th>To Account</th><th class="num">Amount</th><th>Reference</th><th>Note</th></tr></thead>
          <tbody>
            <tr><td>05-Dec-2026</td><td>Bank deposit</td><td>Cash in Hand</td><td>HBL Bank</td><td class="num">150,000.00</td><td>DEP-0045</td><td>Daily deposit</td></tr>
            <tr><td>04-Dec-2026</td><td>Petty cash top-up</td><td>Cash in Hand</td><td>Petty Cash</td><td class="num">10,000.00</td><td>PC-0012</td><td>Weekly</td></tr>
            <tr><td>03-Dec-2026</td><td>Owner drawings</td><td>HBL Bank</td><td>Owner</td><td class="num">50,000.00</td><td>OD-0003</td><td>Personal</td></tr>
            <tr><td>02-Dec-2026</td><td>Bank withdrawal</td><td>HBL Bank</td><td>Cash in Hand</td><td class="num">80,000.00</td><td>WD-0021</td><td>Supplier cash payment</td></tr>
            <tr><td>01-Dec-2026</td><td>Owner capital</td><td>Owner</td><td>HBL Bank</td><td class="num">200,000.00</td><td>OC-0001</td><td>Top-up</td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M12-S04": {
    group: "money",
    breadcrumb: "Expenses and Cash > Bank Reconciliation",
    title: "Bank Reconciliation",
    subtitle: "Bank statement ko ledger se manual match karna",
    roles: "Accountant, Owner",
    perm: "bank.reconcile",
    actions: `<button class="btn">Match</button><button class="btn">Unmatch</button><button class="btn">Add statement line</button><button class="btn btn-primary" onclick="toast('Reconciliation saved')">Finish reconc</button>`,
    render: () => `
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">Statement balance</div><div class="kpi-value">PKR 540,000</div></div>
        <div class="kpi-card"><div class="kpi-label">Ledger balance</div><div class="kpi-value">PKR 538,500</div></div>
        <div class="kpi-card"><div class="kpi-label">Difference</div><div class="kpi-value" style="color:var(--warning-text);">PKR 1,500</div></div>
        <div class="kpi-card"><div class="kpi-label">Unmatched lines</div><div class="kpi-value">3</div></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Date</th><th>Description</th><th class="num">Amount</th><th>Matched</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>03-Dec-2026</td><td>Cash deposit</td><td class="num">150,000.00</td><td>DEP-0045</td><td><span class="status-pill pill-success">Matched</span></td></tr>
            <tr><td>03-Dec-2026</td><td>Cheque 55021 Noor Fabrics</td><td class="num">30,000.00</td><td>PV-00091</td><td><span class="status-pill pill-success">Matched</span></td></tr>
            <tr><td>04-Dec-2026</td><td>Bank charges</td><td class="num">1,500.00</td><td>—</td><td><span class="status-pill pill-warning">Unmatched</span></td></tr>
            <tr><td>04-Dec-2026</td><td>Card settlement</td><td class="num">62,300.00</td><td>SV-00850</td><td><span class="status-pill pill-success">Matched</span></td></tr>
            <tr><td>05-Dec-2026</td><td>Unknown credit</td><td class="num">4,000.00</td><td>—</td><td><span class="status-pill pill-warning">Unmatched</span></td></tr>
          </tbody>
        </table>
      </div>`
  },

  /* ==================== M13: REPORTS & ALERTS DASHBOARD ==================== */
  "M13-S01": {
    group: "dashboard",
    breadcrumb: "Reports and Alerts > Dashboard (Desktop)",
    title: "Dashboard (Desktop)",
    subtitle: "Owner/Manager ke liye aaj ka haal",
    roles: "Owner (all branches), Manager (own branch)",
    perm: "reports.dashboard.view",
    actions: `<button class="btn" onclick="toast('Dashboard refreshed')">Refresh</button><button class="btn">Export</button>`,
    render: () => `
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">Sales today</div><div class="kpi-value">PKR 482,000</div><div class="kpi-sub">as of 09:41</div></div>
        <div class="kpi-card"><div class="kpi-label">Profit</div><div class="kpi-value">PKR 96,000</div><div class="kpi-sub">needs permission</div></div>
        <div class="kpi-card"><div class="kpi-label">Cash in drawer</div><div class="kpi-value">PKR 48,250</div><div class="kpi-sub">Shift S-0412</div></div>
        <div class="kpi-card"><div class="kpi-label">Card and credit sales</div><div class="kpi-value">PKR 120,000</div><div class="kpi-sub">Today</div></div>
        <div class="kpi-card"><div class="kpi-label">Expenses</div><div class="kpi-value">PKR 18,500</div></div>
        <div class="kpi-card"><div class="kpi-label">Low stock</div><div class="kpi-value" style="color:var(--warning-text);">34 items</div></div>
        <div class="kpi-card"><div class="kpi-label">Supplier payments pending</div><div class="kpi-value">PKR 483,700</div></div>
        <div class="kpi-card"><div class="kpi-label">Returns today</div><div class="kpi-value">PKR 12,300</div></div>
      </div>
      <div class="split-layout-wide">
        <div class="card">
          <div class="card-title">Sales by hour (today)</div>
          <div style="display:flex;align-items:flex-end;gap:18px;height:180px;padding:18px 12px 6px;border-bottom:1px solid var(--border);">
            <div style="flex:1;text-align:center;"><div style="height:45px;background:var(--primary-soft);border-radius:6px 6px 0 0;"></div><div style="font-size:12px;margin-top:6px;">9am</div></div>
            <div style="flex:1;text-align:center;"><div style="height:95px;background:#93c5fd;border-radius:6px 6px 0 0;"></div><div style="font-size:12px;margin-top:6px;">12pm</div></div>
            <div style="flex:1;text-align:center;"><div style="height:125px;background:#3b82f6;border-radius:6px 6px 0 0;"></div><div style="font-size:12px;margin-top:6px;">3pm</div></div>
            <div style="flex:1;text-align:center;"><div style="height:150px;background:var(--primary);border-radius:6px 6px 0 0;"></div><div style="font-size:12px;margin-top:6px;">6pm</div></div>
            <div style="flex:1;text-align:center;"><div style="height:110px;background:#2563eb;border-radius:6px 6px 0 0;"></div><div style="font-size:12px;margin-top:6px;">9pm</div></div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Alerts</div>
          <div class="list-stack">
            <div class="select-card" style="display:flex;justify-content:space-between;align-items:center;">
              <div><strong>Low stock: Lawn Kurti XL</strong><div style="font-size:12px;color:var(--text-muted);">Main Branch</div></div>
              <button class="btn btn-sm" onclick="navigateTo('M8-S01')">Open</button>
            </div>
            <div class="select-card" style="display:flex;justify-content:space-between;align-items:center;">
              <div><strong>Cash difference</strong><div style="font-size:12px;color:var(--text-muted);">Shift S-0411</div></div>
              <button class="btn btn-sm" onclick="navigateTo('M13-S03')">Open</button>
            </div>
            <div class="select-card" style="display:flex;justify-content:space-between;align-items:center;">
              <div><strong>Dead stock: Khaddar Shawl</strong><div style="font-size:12px;color:var(--text-muted);">Johar</div></div>
              <span class="status-pill pill-info">Info</span>
            </div>
            <div class="select-card" style="display:flex;justify-content:space-between;align-items:center;">
              <div><strong>Sync pending</strong><div style="font-size:12px;color:var(--text-muted);">2 sales</div></div>
              <button class="btn btn-sm" onclick="navigateTo('M15-S01')">Open</button>
            </div>
          </div>
        </div>
      </div>`
  },

  "M13-S02": {
    group: "insights",
    breadcrumb: "Reports and Alerts > Report Viewer (generic)",
    title: "Report Viewer (generic)",
    subtitle: "Sales, Profit, Stock, Supplier, Customer, Financial reports ek hi pattern mein",
    roles: "Manager, Accountant, Owner, Auditor",
    perm: "reports.view",
    actions: `<button class="btn">Export Excel</button><button class="btn">Export PDF</button><button class="btn">Print</button><button class="btn btn-primary">Save filters</button>`,
    render: () => `
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">Total sales</div><div class="kpi-value">PKR 3,980,000</div></div>
        <div class="kpi-card"><div class="kpi-label">Cost</div><div class="kpi-value">PKR 2,640,000</div></div>
        <div class="kpi-card"><div class="kpi-label">Gross profit</div><div class="kpi-value" style="color:var(--success-text);">PKR 1,340,000</div></div>
        <div class="kpi-card"><div class="kpi-label">Margin</div><div class="kpi-value">33.7 percent</div></div>
      </div>
      <div class="filter-bar">
        <input class="input filter-input" placeholder="Search group..." oninput="filterTableRows(this.value)" />
        <select class="select filter-select"><option>Date range: This month</option></select>
        <select class="select filter-select"><option>Branch: All</option></select>
        <select class="select filter-select"><option>Group by: Category</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Group</th><th class="num">Qty</th><th class="num">Sales</th><th class="num">Cost</th><th class="num">Profit</th></tr></thead>
          <tbody>
            <tr><td><strong>Kurti</strong></td><td class="num">1,240</td><td class="num">1,860,000.00</td><td class="num">1,190,000.00</td><td class="num">670,000.00</td></tr>
            <tr><td><strong>Trousers</strong></td><td class="num">860</td><td class="num">1,120,000.00</td><td class="num">760,000.00</td><td class="num">360,000.00</td></tr>
            <tr><td><strong>Dupatta</strong></td><td class="num">540</td><td class="num">420,000.00</td><td class="num">290,000.00</td><td class="num">130,000.00</td></tr>
            <tr><td><strong>Shawl</strong></td><td class="num">210</td><td class="num">380,000.00</td><td class="num">250,000.00</td><td class="num">130,000.00</td></tr>
            <tr><td><strong>Kids</strong></td><td class="num">190</td><td class="num">200,000.00</td><td class="num">150,000.00</td><td class="num">50,000.00</td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M13-S03": {
    group: "insights",
    breadcrumb: "Reports and Alerts > Alerts Center",
    title: "Alerts Center",
    subtitle: "Smart alerts dekhna aur resolve karna",
    roles: "Owner, Manager",
    perm: "alerts.view, alerts.resolve",
    actions: `<button class="btn">Snooze</button><button class="btn btn-primary" onclick="toast('Selected alerts marked resolved')">Resolve</button>`,
    render: () => `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Alert Type</th><th>Severity</th><th>Message</th><th>Branch</th><th>Time</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>Low stock</strong></td><td><span class="status-pill pill-warning">Medium</span></td><td>Lawn Kurti Black XL is at 3 pcs</td><td>Main</td><td>09:12</td><td><span class="status-pill pill-danger">Open</span></td><td><button class="btn btn-sm">Open record</button></td></tr>
            <tr><td><strong>Cash difference</strong></td><td><span class="status-pill pill-danger">High</span></td><td>Shift S-0411 short by PKR 250</td><td>Main</td><td>Yesterday</td><td><span class="status-pill pill-danger">Open</span></td><td><button class="btn btn-sm">Open record</button></td></tr>
            <tr><td><strong>Dead stock</strong></td><td><span class="status-pill pill-neutral">Low</span></td><td>Khaddar Shawl: no sale for 90 days</td><td>Johar</td><td>01-Dec</td><td><span class="status-pill pill-info">Snoozed</span></td><td><button class="btn btn-sm">Open record</button></td></tr>
            <tr><td><strong>Sync pending</strong></td><td><span class="status-pill pill-warning">Medium</span></td><td>2 offline sales waiting</td><td>Main</td><td>09:30</td><td><span class="status-pill pill-danger">Open</span></td><td><button class="btn btn-sm">Open record</button></td></tr>
            <tr><td><strong>Supplier due</strong></td><td><span class="status-pill pill-warning">Medium</span></td><td>Noor Fabrics invoice due in 3 days</td><td>Main</td><td>30-Nov</td><td><span class="status-pill pill-success">Resolved</span></td><td><button class="btn btn-sm">Open record</button></td></tr>
          </tbody>
        </table>
      </div>`
  },

  /* ==================== M15: OFFLINE & SYNC ==================== */
  "M15-S01": {
    group: "sync",
    breadcrumb: "Offline and Sync > Connection and Sync Status",
    title: "Connection and Sync Status",
    subtitle: "Har waqt connection aur sync ka haal",
    roles: "Cashier, Manager",
    perm: "sync.view",
    actions: `<button class="btn">View queue</button><button class="btn btn-primary" onclick="toast('Syncing 2 pending sales...')">Sync now</button>`,
    render: () => `
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">State</div><div class="kpi-value" style="color:var(--success-text);">Online</div><div class="kpi-sub">Last sync 09:41</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending sales</div><div class="kpi-value">2</div><div class="kpi-sub">waiting to upload</div></div>
        <div class="kpi-card"><div class="kpi-label">Error count</div><div class="kpi-value">0</div><div class="kpi-sub">no errors</div></div>
        <div class="kpi-card"><div class="kpi-label">Last sync</div><div class="kpi-value">09:41</div><div class="kpi-sub">2 min ago</div></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Receipt No.</th><th>Device</th><th class="num">Total</th><th>Created</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><strong>D01-OFF-0012</strong></td><td>POS-Counter-1</td><td class="num">11,200.00</td><td>09:12</td><td><span class="status-pill pill-warning">Pending sync</span></td></tr>
            <tr><td><strong>D01-OFF-0013</strong></td><td>POS-Counter-1</td><td class="num">3,500.00</td><td>09:20</td><td><span class="status-pill pill-warning">Pending sync</span></td></tr>
            <tr><td><strong>D01-000120</strong></td><td>POS-Counter-2</td><td class="num">12,500.00</td><td>08:40</td><td><span class="status-pill pill-success">Synced</span></td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M15-S03": {
    group: "sync",
    breadcrumb: "Offline and Sync > Sync Conflict Resolution",
    title: "Sync Conflict Resolution",
    subtitle: "Offline sales ke sync par stock conflict handle karna",
    roles: "Manager, Owner",
    perm: "sync.conflict.resolve",
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Open (3)</button>
        <button class="tab-btn">Resolved</button>
      </div>
      <div class="split-layout">
        <div class="list-stack">
          <div class="select-card active"><div style="display:flex;justify-content:space-between;"><strong>D01-OFF-0012</strong><span class="status-pill pill-danger">Open</span></div><div style="font-size:12.5px;color:var(--text-secondary);">Stock would go negative</div></div>
          <div class="select-card"><div style="display:flex;justify-content:space-between;"><strong>D01-OFF-0013</strong><span class="status-pill pill-danger">Open</span></div><div style="font-size:12.5px;color:var(--text-secondary);">Price changed</div></div>
          <div class="select-card"><div style="display:flex;justify-content:space-between;"><strong>D01-OFF-0009</strong><span class="status-pill pill-danger">Open</span></div><div style="font-size:12.5px;color:var(--text-secondary);">Customer duplicate</div></div>
        </div>
        <div class="card">
          <div class="card-title">Conflict detail <span class="status-pill pill-danger">Open</span></div>
          <div class="form-grid">
            <div><span class="kpi-label">Sale receipt no.</span><div><strong>D01-OFF-0012</strong></div></div>
            <div><span class="kpi-label">Device</span><div><strong>POS-Counter-1</strong></div></div>
            <div><span class="kpi-label">Item</span><div><strong>K102-BLK-M</strong></div></div>
            <div><span class="kpi-label">Conflict</span><div><span class="status-pill pill-danger">Stock would go negative</span></div></div>
            <div class="form-group full"><span class="kpi-label">Suggested action</span><div><strong>Accept and adjust stock</strong></div></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:18px;">
            <button class="btn">Accept (allow negative)</button>
            <button class="btn">Adjust</button>
            <button class="btn btn-danger-outline">Reject / Review</button>
            <button class="btn btn-primary" onclick="toast('Conflict resolved')">Mark resolved</button>
          </div>
        </div>
      </div>`
  },

  /* ==================== M16: STAFF & HR ==================== */
  "M16-S01": {
    group: "staff",
    breadcrumb: "Staff and HR > Employees List",
    title: "Employees List",
    subtitle: "Sab staff (guard, helper, darzi, cashier) dhoondna",
    roles: "Manager, Accountant, Owner, Auditor (read)",
    perm: "hr.employee.view, hr.employee.create",
    actions: `<button class="btn">Export</button><button class="btn btn-primary" onclick="navigateTo('M16-S02')">+ New Employee</button>`,
    render: () => `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Employee Code</th><th>Name</th><th>Designation</th><th>Branch</th><th>Phone</th><th>Joining Date</th><th>Card Status</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>EMP-0001</strong></td><td>Ali Raza</td><td>Cashier</td><td>Main</td><td>0300-1234567</td><td>01-Mar-2025</td><td><span class="status-pill pill-success">Assigned</span></td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm" onclick="navigateTo('M16-S02')">Edit</button> <button class="btn btn-sm" onclick="navigateTo('M16-S02')">View</button></td></tr>
            <tr><td><strong>EMP-0002</strong></td><td>Hira Malik</td><td>Storekeeper</td><td>Johar</td><td>0301-2345678</td><td>15-Apr-2025</td><td><span class="status-pill pill-success">Assigned</span></td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
            <tr><td><strong>EMP-0003</strong></td><td>Imran Shah</td><td>Guard</td><td>Main</td><td>0302-3456789</td><td>01-Jun-2025</td><td><span class="status-pill pill-success">Assigned</span></td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
            <tr><td><strong>EMP-0004</strong></td><td>Rashid Ali</td><td>Tailor</td><td>Main</td><td>0303-4567890</td><td>10-Aug-2025</td><td><span class="status-pill pill-danger">Missing</span></td><td><span class="status-pill pill-success">Active</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
            <tr><td><strong>EMP-0005</strong></td><td>Sajid Khan</td><td>Helper</td><td>Johar</td><td>0304-5556667</td><td>01-Sep-2025</td><td><span class="status-pill pill-success">Assigned</span></td><td><span class="status-pill pill-neutral">Inactive</span></td><td><button class="btn btn-sm">Edit</button> <button class="btn btn-sm">View</button></td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M16-S02": {
    group: "staff",
    breadcrumb: "Staff and HR > Employee Profile and Form",
    title: "Employee Profile and Form",
    subtitle: "Employee ka record, card, shift, chhutti balance, documents",
    roles: "Manager, Accountant",
    perm: "hr.employee.edit, hr.salary.view",
    actions: `<button class="btn">Assign card</button><button class="btn">Upload document</button><button class="btn btn-primary" onclick="toast('Employee profile saved')">Save</button>`,
    render: () => `
      <div class="tabs-bar">
        <button class="tab-btn active">Details</button>
        <button class="tab-btn">Card / ID</button>
        <button class="tab-btn">Shift</button>
        <button class="tab-btn">Leave</button>
        <button class="tab-btn">Documents</button>
        <button class="tab-btn">Salary</button>
      </div>
      <div class="split-layout-wide">
        <div class="card">
          <div class="card-title">Details</div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Name</label><input class="input" value="Ali Raza" /></div>
            <div class="form-group"><label class="form-label">CNIC</label><input class="input" value="************-1" readonly /></div>
            <div class="form-group"><label class="form-label">Phone *</label><input class="input" value="0300-1234567" /></div>
            <div class="form-group"><label class="form-label">Branch</label><input class="input" value="Main Branch" /></div>
            <div class="form-group"><label class="form-label">Designation</label><input class="input" value="Cashier" /></div>
            <div class="form-group"><label class="form-label">Joining date</label><input class="input" value="01-Mar-2025" /></div>
            <div class="form-group full"><label class="form-label">Address</label><input class="input" placeholder="Enter address" /></div>
          </div>
        </div>
        <div>
          <div class="card">
            <div class="card-title">Card <span class="status-pill pill-success">Active</span></div>
            <div>Card no.: <strong>C-004512</strong></div>
            <div style="font-size:12.5px;color:var(--text-secondary);">Status: Assigned</div>
          </div>
          <div class="notice-banner notice-warning">
            <strong>Sensitive data</strong><br />
            CNIC is masked. Reveal needs permission and is logged.
          </div>
        </div>
      </div>`
  },

  "M16-S03": {
    group: "staff",
    fullscreen: true,
    render: () => `
      <div style="min-height:100vh;display:grid;place-items:center;padding:20px;background:#0f172a;color:#fff;">
        <div style="width:100%;max-width:480px;text-align:center;">
          <div style="margin-bottom:14px;"><button class="btn btn-sm" onclick="navigateTo('M16-S04')">&larr; Exit Kiosk Mode</button></div>
          <div class="card" style="padding:36px;color:var(--text-primary);">
            <div class="brand-mark" style="margin:0 auto 12px;width:44px;height:44px;">CS</div>
            <div style="font-weight:700;font-size:18px;">Main Branch &mdash; Attendance</div>
            <div style="font-size:13px;color:var(--text-muted);margin-bottom:22px;">Saturday, 05 Dec 2026 &bull; 09:02</div>
            <div style="border:2px dashed var(--primary);border-radius:12px;padding:28px 16px;background:#eff6ff;cursor:pointer;" onclick="toast('Card scanned: Ali Raza Sign-in 09:02')">
              <div style="font-size:18px;font-weight:700;color:var(--primary);">Card scan karein</div>
              <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Tap RFID card or click to simulate scan</div>
            </div>
            <div class="notice-banner notice-info" style="margin-top:18px;">
              <strong>Ali Raza</strong> &mdash; Sign-in <strong>09:02</strong>
            </div>
          </div>
        </div>
      </div>`
  },

  "M16-S04": {
    group: "staff",
    breadcrumb: "Staff and HR > Daily Attendance and Exceptions",
    title: "Daily Attendance and Exceptions",
    subtitle: "Roz ke din ka hisaab aur payroll se pehle exceptions dekhna",
    roles: "Manager, Accountant (read)",
    perm: "hr.attendance.view, hr.attendance.fix",
    actions: `<button class="btn">Export</button><button class="btn btn-primary" onclick="toast('Attendance marked reviewed')">Mark reviewed</button>`,
    render: () => `
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">Present</div><div class="kpi-value" style="color:var(--success-text);">42</div></div>
        <div class="kpi-card"><div class="kpi-label">Late</div><div class="kpi-value" style="color:var(--warning-text);">5</div></div>
        <div class="kpi-card"><div class="kpi-label">Absent</div><div class="kpi-value" style="color:var(--danger-text);">2</div></div>
        <div class="kpi-card"><div class="kpi-label">On leave</div><div class="kpi-value">3</div></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Employee</th><th>Shift</th><th>In</th><th>Out</th><th class="num">Hours</th><th class="num">Late Minutes</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>Ali Raza</strong></td><td>Morning</td><td>09:02</td><td>—</td><td class="num">Open</td><td class="num">0</td><td><span class="status-pill pill-success">Present</span></td><td><button class="btn btn-sm">Fix</button></td></tr>
            <tr><td><strong>Hira Malik</strong></td><td>Morning</td><td>09:25</td><td>—</td><td class="num">Open</td><td class="num">25</td><td><span class="status-pill pill-warning">Late</span></td><td><button class="btn btn-sm">Fix</button></td></tr>
            <tr><td><strong>Imran Shah</strong></td><td>Night</td><td>—</td><td>—</td><td class="num">0</td><td class="num">0</td><td><span class="status-pill pill-danger">Absent</span></td><td><button class="btn btn-sm">Fix</button></td></tr>
            <tr><td><strong>Rashid Ali</strong></td><td>Morning</td><td>09:00</td><td>17:30</td><td class="num">8.5</td><td class="num">0</td><td><span class="status-pill pill-success">Present</span></td><td><button class="btn btn-sm">Fix</button></td></tr>
            <tr><td><strong>Sajid Khan</strong></td><td>Morning</td><td>—</td><td>—</td><td class="num">0</td><td class="num">0</td><td><span class="status-pill pill-info">On leave</span></td><td><button class="btn btn-sm">View</button></td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M16-S05": {
    group: "staff",
    breadcrumb: "Staff and HR > Leave Requests",
    title: "Leave Requests",
    subtitle: "Chhutti ki darkhwast approve/reject (half day aur full day)",
    roles: "Manager (approve), Accountant (view)",
    perm: "hr.leave.view, hr.leave.approve",
    render: () => `
      <div class="tabs-bar"><button class="tab-btn active">Pending (3)</button><button class="tab-btn">History</button></div>
      <div class="split-layout">
        <div class="list-stack">
          <div class="select-card active"><div style="display:flex;justify-content:space-between;"><strong>Hira Malik</strong><span class="status-pill pill-warning">Pending</span></div><div style="font-size:12.5px;color:var(--text-secondary);">08-Dec to 09-Dec &bull; 2 days</div></div>
          <div class="select-card"><div style="display:flex;justify-content:space-between;"><strong>Sajid Khan</strong><span class="status-pill pill-warning">Pending</span></div><div style="font-size:12.5px;color:var(--text-secondary);">06-Dec &bull; Half day</div></div>
          <div class="select-card"><div style="display:flex;justify-content:space-between;"><strong>Ali Raza</strong><span class="status-pill pill-warning">Pending</span></div><div style="font-size:12.5px;color:var(--text-secondary);">20-Dec to 22-Dec &bull; 3 days</div></div>
        </div>
        <div class="card">
          <div class="card-title">Leave request <span class="status-pill pill-warning">Pending</span></div>
          <div class="form-grid">
            <div><span class="kpi-label">Employee</span><div><strong>Hira Malik</strong></div></div>
            <div><span class="kpi-label">Leave type</span><div><strong>Casual leave</strong></div></div>
            <div><span class="kpi-label">From</span><div><strong>08-Dec-2026</strong></div></div>
            <div><span class="kpi-label">To</span><div><strong>09-Dec-2026</strong></div></div>
            <div><span class="kpi-label">Balance</span><div><strong>6 days</strong></div></div>
            <div><span class="kpi-label">Reason</span><div>Family function</div></div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px;">
            <button class="btn btn-danger-outline" onclick="toast('Leave rejected')">Reject</button>
            <button class="btn btn-primary" onclick="toast('Leave approved')">Approve</button>
          </div>
        </div>
      </div>`
  },

  "M16-S06": {
    group: "staff",
    breadcrumb: "Staff and HR > Attendance Disputes and Manual Correction",
    title: "Attendance Disputes and Manual Correction",
    subtitle: "Employee ka aitraaz sunna aur manager ka manual correction (wajah ke saath)",
    roles: "Manager",
    perm: "hr.attendance.fix, hr.dispute.resolve",
    render: () => `
      <div class="split-layout">
        <div class="list-stack">
          <div class="select-card active"><div style="display:flex;justify-content:space-between;"><strong>Hira Malik | 03-Dec</strong><span class="status-pill pill-danger">Open</span></div><div style="font-size:12.5px;color:var(--text-secondary);">Scan missed at entrance</div></div>
          <div class="select-card"><div style="display:flex;justify-content:space-between;"><strong>Rashid Ali | 02-Dec</strong><span class="status-pill pill-danger">Open</span></div><div style="font-size:12.5px;color:var(--text-secondary);">Sign-out not recorded</div></div>
        </div>
        <div class="card">
          <div class="card-title">Dispute <span class="status-pill pill-danger">Open</span></div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Employee</label><input class="input" value="Hira Malik" readonly /></div>
            <div class="form-group"><label class="form-label">Date</label><input class="input" value="03-Dec-2026" readonly /></div>
            <div class="form-group"><label class="form-label">Scans of the day</label><input class="input" value="09:25 in (no out)" readonly /></div>
            <div class="form-group"><label class="form-label">Proposed In</label><input class="input" value="09:25" /></div>
            <div class="form-group"><label class="form-label">Proposed Out</label><input class="input" value="17:30" /></div>
            <div class="form-group"><label class="form-label">Correction reason</label><input class="input" placeholder="Enter correction reason" /></div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;">
            <button class="btn btn-danger-outline">Reject dispute</button>
            <button class="btn btn-primary" onclick="toast('Attendance correction applied')">Apply correction</button>
          </div>
        </div>
      </div>`
  },

  "M16-S07": {
    group: "staff",
    breadcrumb: "Staff and HR > Shifts, Holidays and Rules",
    title: "Shifts, Holidays and Rules",
    subtitle: "Shift timings, holidays aur late/overtime ke qaide",
    roles: "Owner, Manager",
    perm: "hr.settings.manage",
    actions: `<button class="btn">+ New shift</button><button class="btn btn-primary" onclick="toast('HR rules saved')">Save</button>`,
    render: () => `
      <div class="tabs-bar"><button class="tab-btn active">Shifts</button><button class="tab-btn">Holidays</button><button class="tab-btn">Rules</button></div>
      <div class="split-layout-wide">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Shift Name</th><th>Start</th><th>End</th><th>Night Shift</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Morning</strong></td><td>09:00</td><td>17:30</td><td>No</td><td><span class="status-pill pill-success">Active</span></td></tr>
              <tr><td><strong>Evening</strong></td><td>13:00</td><td>21:30</td><td>No</td><td><span class="status-pill pill-success">Active</span></td></tr>
              <tr><td><strong>Night guard</strong></td><td>21:00</td><td>07:00</td><td>Yes</td><td><span class="status-pill pill-success">Active</span></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <div class="card-title">Rules</div>
          <div class="form-grid">
            <div class="form-group"><label class="form-label">Late grace minutes</label><input class="input" value="10 [settings se]" /></div>
            <div class="form-group"><label class="form-label">Late deduction</label><input class="input" value="[settings se]" /></div>
            <div class="form-group"><label class="form-label">Overtime rule</label><input class="input" value="[settings se]" /></div>
            <div class="form-group"><label class="form-label">Duplicate scan window (min)</label><input class="input" value="2-5" /></div>
          </div>
        </div>
      </div>`
  },

  "M16-S08": {
    group: "staff",
    breadcrumb: "Staff and HR > Payroll Run",
    title: "Payroll Run",
    subtitle: "Mahine ki tankhwah banana, review karna, finalize karna",
    roles: "Accountant (create), Owner (approve)",
    perm: "hr.payroll.create, hr.payroll.approve",
    actions: `<button class="btn">Add adjustment</button><button class="btn">Print payslips</button><button class="btn btn-primary" onclick="toast('Payroll approved for Nov 2026')">Approve</button>`,
    render: () => `
      <div class="tabs-bar"><button class="tab-btn active">Draft</button><button class="tab-btn">Review</button><button class="tab-btn">Approved</button><button class="tab-btn">Paid</button></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Employee</th><th class="num">Base</th><th class="num">Overtime</th><th class="num">Bonus</th><th class="num">Deductions</th><th class="num">Net Pay</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><strong>Ali Raza</strong></td><td class="num">45,000.00</td><td class="num">2,500.00</td><td class="num">0.00</td><td class="num">1,200.00</td><td class="num"><strong>46,300.00</strong></td><td><span class="status-pill pill-warning">Draft</span></td></tr>
            <tr><td><strong>Hira Malik</strong></td><td class="num">40,000.00</td><td class="num">0.00</td><td class="num">2,000.00</td><td class="num">800.00</td><td class="num"><strong>41,200.00</strong></td><td><span class="status-pill pill-warning">Draft</span></td></tr>
            <tr><td><strong>Imran Shah</strong></td><td class="num">32,000.00</td><td class="num">4,000.00</td><td class="num">0.00</td><td class="num">0.00</td><td class="num"><strong>36,000.00</strong></td><td><span class="status-pill pill-warning">Draft</span></td></tr>
            <tr><td><strong>Rashid Ali</strong></td><td class="num">55,000.00</td><td class="num">0.00</td><td class="num">5,000.00</td><td class="num">0.00</td><td class="num"><strong>60,000.00</strong></td><td><span class="status-pill pill-warning">Draft</span></td></tr>
          </tbody>
        </table>
      </div>`
  },

  "M16-S09": {
    group: "staff",
    breadcrumb: "Staff and HR > Employee Advances",
    title: "Employee Advances",
    subtitle: "Advance dena aur payroll mein katoti ka hisaab",
    roles: "Accountant, Manager (approve)",
    perm: "hr.advance.create, hr.advance.approve",
    actions: `<button class="btn btn-primary">+ New advance</button>`,
    render: () => `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Employee</th><th>Date</th><th class="num">Amount</th><th>Reason</th><th class="num">Recovery / Month</th><th class="num">Balance</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><strong>Ali Raza</strong></td><td>01-Nov-2026</td><td class="num">20,000.00</td><td>Medical</td><td class="num">5,000.00</td><td class="num">15,000.00</td><td><span class="status-pill pill-success">Active</span></td></tr>
            <tr><td><strong>Rashid Ali</strong></td><td>15-Oct-2026</td><td class="num">30,000.00</td><td>Family</td><td class="num">10,000.00</td><td class="num">10,000.00</td><td><span class="status-pill pill-success">Active</span></td></tr>
            <tr><td><strong>Sajid Khan</strong></td><td>28-Nov-2026</td><td class="num">10,000.00</td><td>Personal</td><td class="num">5,000.00</td><td class="num">10,000.00</td><td><span class="status-pill pill-warning">Pending</span></td></tr>
          </tbody>
        </table>
      </div>`
  }
};

/* ==================== POS & RETURN MODALS (M10-S01, S03..S05, M11-S01..S03, M12-S03) ==================== */
const MODALS = {
  "M10-S01": `
    <div class="modal-header">
      <div>
        <span class="code-tag">M10-S01</span> <span class="role-tag">Roles: Cashier, Manager &bull; Permission: pos.shift.open</span>
        <h2 class="page-title" style="margin-top:6px;">Open Shift</h2>
        <p class="page-subtitle">Bina shift sale nahi hoti. Opening cash gin kar likhein.</p>
      </div>
      <button class="icon-btn" onclick="closeModal()">&times;</button>
    </div>
    <div class="grid-3" style="margin-bottom:14px;">
      <div class="form-group"><label class="form-label">Branch</label><input class="input" value="Main Branch" readonly /></div>
      <div class="form-group"><label class="form-label">Cashier</label><input class="input" value="Ali Raza" readonly /></div>
      <div class="form-group"><label class="form-label">Device</label><input class="input" value="POS-Counter-1" readonly /></div>
    </div>
    <div class="table-wrap" style="margin-bottom:14px;">
      <table>
        <thead><tr><th>Denomination</th><th class="num">Count</th><th class="num">Subtotal</th></tr></thead>
        <tbody>
          <tr><td>5,000</td><td class="num">2</td><td class="num">10,000.00</td></tr>
          <tr><td>1,000</td><td class="num">5</td><td class="num">5,000.00</td></tr>
          <tr><td>500</td><td class="num">6</td><td class="num">3,000.00</td></tr>
          <tr><td>100</td><td class="num">20</td><td class="num">2,000.00</td></tr>
          <tr><td>Coins</td><td class="num">0</td><td class="num">0.00</td></tr>
        </tbody>
      </table>
    </div>
    <div class="hero-amount-box" style="display:flex;justify-content:space-between;align-items:center;">
      <strong>Opening total</strong>
      <span class="hero-amount-value">PKR 20,000.00</span>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="closeModal();toast('Shift opened with PKR 20,000.00')">Open Shift</button>
    </div>`,

  "M10-S03": `
    <div class="modal-header">
      <div>
        <span class="code-tag">M10-S03</span> <span class="role-tag">Roles: Cashier &bull; Permission: pos.sale.complete</span>
        <h2 class="page-title" style="margin-top:6px;">Payment</h2>
        <p class="page-subtitle">Payment lena (cash, card, wallet, credit, store credit, split) aur sale complete karna</p>
      </div>
      <button class="icon-btn" onclick="closeModal()">&times;</button>
    </div>
    <div class="hero-amount-box">
      <div style="font-size:12px;color:var(--primary-text);font-weight:600;">Amount due</div>
      <div class="hero-amount-value">PKR 11,200.00</div>
    </div>
    <div class="choice-grid">
      <button class="choice-btn active">Cash</button>
      <button class="choice-btn">Card</button>
      <button class="choice-btn">Wallet</button>
      <button class="choice-btn">Credit</button>
      <button class="choice-btn">Store credit</button>
    </div>
    <div style="display:flex;gap:8px;margin-bottom:14px;">
      <button class="btn btn-sm">Exact</button>
      <button class="btn btn-sm">500</button>
      <button class="btn btn-sm">1,000</button>
      <button class="btn btn-sm">5,000</button>
    </div>
    <div class="form-grid" style="margin-bottom:16px;">
      <div class="form-group"><label class="form-label">Amount</label><input class="input" value="11,200.00" /></div>
      <div class="form-group"><label class="form-label">Tendered cash</label><input class="input" value="12,000.00" /></div>
      <div class="form-group"><label class="form-label">Reference no.</label><input class="input" placeholder="Enter reference no." /></div>
      <div class="form-group"><label class="form-label">Change due</label><input class="input" value="800.00" readonly /></div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn" onclick="closeModal()">Back to cart</button>
      <button class="btn">Add payment</button>
      <button class="btn btn-primary" onclick="openModal('M10-S05')">Complete Sale</button>
    </div>`,

  "M10-S04": `
    <div class="modal-header">
      <div>
        <span class="code-tag">M10-S04</span> <span class="role-tag">Roles: Cashier &bull; Permission: pos.sale.hold</span>
        <h2 class="page-title" style="margin-top:6px;">Held Sales</h2>
        <p class="page-subtitle">Sale ko rokna aur wapas resume karna (no stock reserve)</p>
      </div>
      <button class="icon-btn" onclick="closeModal()">&times;</button>
    </div>
    <div class="table-wrap" style="margin-bottom:16px;">
      <table>
        <thead><tr><th>Hold Time</th><th>Customer</th><th class="num">Items Count</th><th class="num">Total</th><th>Note</th></tr></thead>
        <tbody>
          <tr><td>09:12</td><td>Walk-in</td><td class="num">3</td><td class="num">11,200.00</td><td>Customer fetching card</td></tr>
          <tr><td>10:40</td><td>Sana Khan</td><td class="num">1</td><td class="num">3,500.00</td><td>Size check</td></tr>
          <tr><td>11:05</td><td>Walk-in</td><td class="num">2</td><td class="num">5,600.00</td><td>-</td></tr>
        </tbody>
      </table>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn" onclick="closeModal()">Close</button>
      <button class="btn btn-danger">Delete held</button>
      <button class="btn btn-primary" onclick="closeModal();toast('Held sale resumed')">Resume</button>
    </div>`,

  "M10-S05": `
    <div class="modal-header">
      <div>
        <span class="code-tag">M10-S05</span> <span class="role-tag">Roles: Cashier, Manager &bull; Permission: pos.receipt.print</span>
        <h2 class="page-title" style="margin-top:6px;">Receipt Preview and Delivery</h2>
        <p class="page-subtitle">Receipt print, reprint, WhatsApp bhejna</p>
      </div>
      <button class="icon-btn" onclick="closeModal()">&times;</button>
    </div>
    <div class="grid-2" style="margin-bottom:16px;">
      <div class="thermal-receipt">
        <div style="text-align:center;font-weight:700;">ClotheStock Garments<br />Main Branch | Tax no. 1234567<br />Receipt D01-000124</div>
        <hr style="margin:8px 0;border:none;border-top:1px dashed #94a3b8;" />
        <div style="display:flex;justify-content:space-between;"><span>Lawn Kurti x1</span><span>3,500.00</span></div>
        <div style="display:flex;justify-content:space-between;"><span>Cotton Trouser x2</span><span>4,200.00</span></div>
        <div style="display:flex;justify-content:space-between;"><span>Dupatta x1</span><span>1,800.00</span></div>
        <div style="display:flex;justify-content:space-between;"><span>Tax</span><span>1,700.00</span></div>
        <hr style="margin:8px 0;border:none;border-top:1px dashed #94a3b8;" />
        <div style="display:flex;justify-content:space-between;font-weight:700;"><span>TOTAL</span><span>11,200.00</span></div>
        <div style="display:flex;justify-content:space-between;"><span>Cash</span><span>12,000.00</span></div>
        <div style="display:flex;justify-content:space-between;"><span>Change</span><span>800.00</span></div>
        <div style="text-align:center;margin-top:10px;font-weight:600;">7 days return policy</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="form-group"><label class="form-label">WhatsApp number</label><input class="input" value="0300-1234567" /></div>
        <div class="form-group"><label class="form-label">Copies</label><input class="input" value="1" /></div>
      </div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn" onclick="closeModal()">New Sale</button>
      <button class="btn" onclick="toast('Receipt sent on WhatsApp')">Send WhatsApp</button>
      <button class="btn btn-primary" onclick="toast('Printing receipt D01-000124')">Print</button>
    </div>`,

  "M11-S01": `
    <div class="modal-header">
      <div>
        <span class="code-tag">M11-S01</span> <span class="role-tag">Roles: Cashier (limited), Manager</span>
        <h2 class="page-title" style="margin-top:6px;">Return Lookup (Original Receipt)</h2>
        <p class="page-subtitle">Original sale dhoondna, return sirf original sale ke against hota hai</p>
      </div>
      <button class="icon-btn" onclick="closeModal()">&times;</button>
    </div>
    <div class="form-grid" style="margin-bottom:14px;">
      <div class="form-group"><label class="form-label">Receipt no. or barcode *</label><input class="input" value="D01-000124" /></div>
      <div class="form-group"><label class="form-label">Customer phone</label><input class="input" placeholder="Enter customer phone" /></div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Receipt No.</th><th>Date</th><th class="num">Items Count</th><th class="num">Total</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td><strong>D01-000124</strong></td><td>02-Dec-2026</td><td class="num">3</td><td class="num">11,200.00</td><td><span class="status-pill pill-success">In window</span></td></tr>
          <tr><td><strong>D01-000098</strong></td><td>28-Nov-2026</td><td class="num">2</td><td class="num">5,600.00</td><td><span class="status-pill pill-success">In window</span></td></tr>
          <tr><td><strong>D01-000041</strong></td><td>10-Nov-2026</td><td class="num">1</td><td class="num">3,500.00</td><td><span class="status-pill pill-danger">Window over</span></td></tr>
        </tbody>
      </table>
    </div>
    <div class="notice-banner notice-warning" style="margin-bottom:14px;">Window khatam ho to Manager approval chahiye (default 7 din).</div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="openModal('M11-S02')">Select sale</button>
    </div>`,

  "M11-S02": `
    <div class="modal-header">
      <div>
        <span class="code-tag">M11-S02</span> <span class="role-tag">Roles: Cashier, Manager</span>
        <h2 class="page-title" style="margin-top:6px;">Return Items and Reason</h2>
        <p class="page-subtitle">Wapas aane wali items chunna, qty aur wajah likhna</p>
      </div>
      <button class="icon-btn" onclick="closeModal()">&times;</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Item</th><th class="num">Sold Qty</th><th class="num">Already Returned</th><th class="num">Return Qty</th><th class="num">Price Paid</th><th>Reason</th></tr></thead>
        <tbody>
          <tr><td><strong>Lawn Kurti K102-BLK-M</strong></td><td class="num">1</td><td class="num">0</td><td class="num">1</td><td class="num">3,500.00</td><td>Wrong size</td></tr>
          <tr><td><strong>Cotton Trouser T210-NVY-32</strong></td><td class="num">2</td><td class="num">0</td><td class="num">0</td><td class="num">2,100.00</td><td>-</td></tr>
          <tr><td><strong>Dupatta D018-MRN-F</strong></td><td class="num">1</td><td class="num">0</td><td class="num">0</td><td class="num">1,800.00</td><td>-</td></tr>
        </tbody>
      </table>
    </div>
    <div class="notice-banner notice-info" style="margin-bottom:14px;">Damaged ya supplier defect items stock mein wapas nahi jate, Damage mein jate hain.</div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn" onclick="openModal('M11-S01')">Back</button>
      <button class="btn btn-primary" onclick="openModal('M11-S03')">Continue</button>
    </div>`,

  "M11-S03": `
    <div class="modal-header">
      <div>
        <span class="code-tag">M11-S03</span> <span class="role-tag">Roles: Cashier, Manager</span>
        <h2 class="page-title" style="margin-top:6px;">Refund or Exchange</h2>
        <p class="page-subtitle">Refund method chunna ya exchange (naya sale linked)</p>
      </div>
      <button class="icon-btn" onclick="closeModal()">&times;</button>
    </div>
    <div class="hero-amount-box">
      <div style="font-size:12px;color:var(--primary-text);font-weight:600;">Refund total</div>
      <div class="hero-amount-value">PKR 3,500.00</div>
    </div>
    <div class="choice-grid">
      <button class="choice-btn active">Cash</button>
      <button class="choice-btn">Card reversal</button>
      <button class="choice-btn">Store credit</button>
      <button class="choice-btn">Adjust receivable</button>
    </div>
    <div class="notice-banner notice-info" style="margin-bottom:14px;">Refund limit se upar ho to Manager PIN chahiye. Walk-in customer ko store credit nahi milta.</div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn" onclick="openModal('M11-S02')">Back</button>
      <button class="btn" onclick="closeModal();toast('Linked exchange sale started')">Start Exchange</button>
      <button class="btn btn-primary" onclick="closeModal();toast('Return RET-00013 completed')">Complete Return</button>
    </div>`,

  "M12-S03": `
    <div class="modal-header">
      <div>
        <span class="code-tag">M12-S03</span>
        <h2 class="page-title" style="margin-top:6px;">Shift Close and Daily Cash Summary</h2>
        <p class="page-subtitle">Shift band karna, cash count, difference, aur roz ka cash summary</p>
      </div>
      <button class="icon-btn" onclick="closeModal()">&times;</button>
    </div>
    <div class="grid-3" style="margin-bottom:14px;">
      <div class="kpi-card"><div class="kpi-label">Expected cash</div><div class="kpi-value">PKR 48,250.00</div></div>
      <div class="kpi-card"><div class="kpi-label">Counted total</div><div class="kpi-value">PKR 48,000.00</div></div>
      <div class="kpi-card"><div class="kpi-label">Difference</div><div class="kpi-value" style="color:var(--danger-text);">- PKR 250.00</div></div>
    </div>
    <div class="table-wrap" style="margin-bottom:12px;">
      <table>
        <thead><tr><th>Denomination</th><th class="num">Count</th><th class="num">Subtotal</th></tr></thead>
        <tbody>
          <tr><td>5,000</td><td class="num">6</td><td class="num">30,000.00</td></tr>
          <tr><td>1,000</td><td class="num">12</td><td class="num">12,000.00</td></tr>
          <tr><td>500</td><td class="num">8</td><td class="num">4,000.00</td></tr>
          <tr><td>100</td><td class="num">20</td><td class="num">2,000.00</td></tr>
          <tr><td>Coins</td><td class="num">0</td><td class="num">0.00</td></tr>
        </tbody>
      </table>
    </div>
    <div class="form-group" style="margin-bottom:12px;"><label class="form-label">Reason *</label><input class="input" placeholder="Enter reason" /></div>
    <div class="notice-banner notice-warning" style="margin-bottom:14px;">Difference threshold se upar ho to Manager approval chahiye [settings se].</div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn">Recount</button>
      <button class="btn">Approve difference</button>
      <button class="btn btn-primary" onclick="closeModal();toast('Shift closed & summary generated')">Close Shift</button>
    </div>`
};

/* ==================== ROUTER & INTERACTION LOGIC ==================== */
let currentScreenId = "M13-S01";
let isOnline = true;

function navigateTo(screenId) {
  if (MODALS[screenId]) {
    openModal(screenId);
    return;
  }
  const screen = SCREENS[screenId];
  if (!screen) return;

  currentScreenId = screenId;
  toggleSidebar(false);

  const erpShell = document.getElementById("erp-shell");
  const fsShell = document.getElementById("fullscreen-shell");

  if (screen.fullscreen) {
    erpShell.classList.add("hidden");
    fsShell.classList.remove("hidden");
    fsShell.innerHTML = screen.render();
    return;
  }

  fsShell.classList.add("hidden");
  erpShell.classList.remove("hidden");

  renderSidebar(screen.group);
  renderSubscreenStrip(screen.group, screenId);

  const main = document.getElementById("main-content");
  main.innerHTML = `
    <div class="breadcrumb">${screen.breadcrumb || ""}</div>
    <div class="page-header">
      <div>
        <h1 class="page-title">${screen.title}</h1>
        <div class="page-subtitle">${screen.subtitle || ""}</div>
        <div class="meta-strip">
          <span class="code-tag">${screenId}</span>
          ${screen.roles ? `<span class="role-tag">Roles: ${screen.roles}</span>` : ""}
          ${screen.perm ? `<span class="role-tag">Permission: ${screen.perm}</span>` : ""}
        </div>
      </div>
      <div class="header-actions">${screen.actions || ""}</div>
    </div>
    ${screen.render()}
  `;
}

function renderSidebar(activeGroup) {
  const nav = document.getElementById("sidebar-nav");
  nav.innerHTML = SIDEBAR_GROUPS.map(g => `
    <button class="nav-item ${g.id === activeGroup ? "active" : ""}" onclick="navigateTo('${g.defaultScreen}')">
      <span>${g.label}</span>
      ${g.badge ? `<span class="nav-badge">${g.badge}</span>` : ""}
    </button>
  `).join("");
}

function renderSubscreenStrip(groupId, activeId) {
  const strip = document.getElementById("subscreen-strip");
  const group = SIDEBAR_GROUPS.find(g => g.id === groupId);
  if (!group || group.screens.length <= 1) {
    strip.innerHTML = "";
    return;
  }
  strip.innerHTML = group.screens.map(id => {
    const label = SCREENS[id]?.title || id;
    return `<button class="sub-pill ${id === activeId ? "active" : ""}" onclick="navigateTo('${id}')">${id}: ${label}</button>`;
  }).join("");
}

function openModal(modalId) {
  const overlay = document.getElementById("modal-overlay");
  const container = document.getElementById("modal-container");
  if (!MODALS[modalId]) return;
  container.innerHTML = MODALS[modalId];
  overlay.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-overlay").classList.add("hidden");
}

function closeModalOnBackdrop(e) {
  if (e.target.id === "modal-overlay") closeModal();
}

function toggleSidebar(open) {
  document.getElementById("sidebar").classList.toggle("open", open);
  document.getElementById("sidebar-backdrop").classList.toggle("open", open);
}

function toggleNetworkState() {
  isOnline = !isOnline;
  const badge = document.getElementById("network-badge");
  const footer = document.getElementById("sync-footer-text");
  badge.textContent = isOnline ? "Online" : "Offline";
  badge.className = `status-pill ${isOnline ? "pill-success" : "pill-warning"}`;
  footer.textContent = isOnline ? "Synced just now" : "Offline — queuing locally";
  toast(isOnline ? "Connection restored: Online" : "Switched to Offline mode");
}

function filterTableRows(query) {
  const q = query.toLowerCase();
  document.querySelectorAll("#main-content tbody tr").forEach(tr => {
    tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
  });
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}

/* Command Palette (Ctrl+K) */
const ALL_SEARCHABLE = [
  ...Object.entries(SCREENS).map(([id, s]) => ({ id, title: s.title || id, sub: s.breadcrumb || "Fullscreen View" })),
  { id: "M10-S01", title: "Open Shift (Modal)", sub: "POS Shift Opening" },
  { id: "M10-S03", title: "POS Payment (Modal)", sub: "Cash, Card, Wallet, Split" },
  { id: "M10-S04", title: "Held Sales (Modal)", sub: "Resume held POS carts" },
  { id: "M10-S05", title: "Receipt Preview & Delivery (Modal)", sub: "Thermal print & WhatsApp" },
  { id: "M11-S01", title: "Return Lookup (Modal)", sub: "Original receipt search" },
  { id: "M11-S02", title: "Return Items & Reason (Modal)", sub: "Return qty & defect routing" },
  { id: "M11-S03", title: "Refund or Exchange (Modal)", sub: "Cash, Card, Store credit" },
  { id: "M12-S03", title: "Shift Close & Cash Summary (Modal)", sub: "Denomination count & variance" }
];

function openCommandPalette() {
  document.getElementById("cmd-overlay").classList.remove("hidden");
  const input = document.getElementById("cmd-input");
  input.value = "";
  filterCommandPalette("");
  setTimeout(() => input.focus(), 30);
}

function closeCommandPalette() {
  document.getElementById("cmd-overlay").classList.add("hidden");
}

function filterCommandPalette(query) {
  const q = query.toLowerCase();
  const matches = ALL_SEARCHABLE.filter(item =>
    item.id.toLowerCase().includes(q) || item.title.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q)
  );
  document.getElementById("cmd-results").innerHTML = matches.map(m => `
    <div class="cmd-item" onclick="closeCommandPalette();navigateTo('${m.id}')">
      <div><strong>${m.title}</strong><div style="font-size:12px;color:var(--text-muted);">${m.sub}</div></div>
      <span class="code-tag">${m.id}</span>
    </div>
  `).join("") || `<div style="padding:14px;color:var(--text-muted);">No matching screen found</div>`;
}

document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openCommandPalette();
  } else if (e.key === "Escape") {
    closeCommandPalette();
    closeModal();
  }
});

// Initialize on Dashboard (M13-S01)
navigateTo("M13-S01");
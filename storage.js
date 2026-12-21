const useBrowserStorage = !window.APP_CONFIG?.apiBaseUrl && window.APP_CONFIG?.storage !== 'php';
const ids = {
  vehicles:'VehicleID', maintenance:'MaintenanceID', fuel:'FuelLogID',
  trips:'TripID', inventory:'PartID', compliance:'ComplianceID', reservations:'ReservationID'
};

function reportEfficiency(db) {
  return db.vehicles.flatMap(vehicle => {
    const logs = db.fuel.filter(row => row.VehicleID == vehicle.VehicleID)
      .sort((a,b)=>a.Odometer-b.Odometer);
    if (logs.length < 2) return [];
    const distance = logs.at(-1).Odometer - logs[0].Odometer;
    const liters = logs.slice(1).reduce((sum,row)=>sum+Number(row.Liters),0);
    return [{Model:vehicle.Model, KmPerLiter:Number((distance/liters).toFixed(2))}];
  });
}

function localRequest(path, options) {
  const key = 'fleet.v1';
  const db = JSON.parse(localStorage.getItem(key)) || {
    ...Object.fromEntries(Object.keys(ids).map(name=>[name,[]])),
    drivers:[{DriverID:1,Name:'Driver 1'},{DriverID:2,Name:'Driver 2'}], next:1
  };
  const url = new URL(path,'http://localhost');
  const name = url.pathname.split('/').pop().split('.')[0];
  if (name === 'fuel_efficiency') return Response.json(reportEfficiency(db));
  const rows = db[name === 'maintenance_costs' ? 'maintenance' : name];
  const id = ids[name];
  const invalid = () => new Response(null,{status:400});
  if (options.method === 'POST') {
    let row = JSON.parse(options.body);
    if (Object.entries(row).some(([k,v])=>k !== 'variant' && !v.trim())) return invalid();
    if (name === 'vehicles') {
      const {make,model,variant,year,vin,regNo} = row;
      if (rows.some(v=>v.VIN === vin || v.RegistrationNo === regNo)) return invalid();
      row = {Make:make,Model:model,Variant:variant,Year:year,VIN:vin,RegistrationNo:regNo};
    }
    if (row.VehicleID && !db.vehicles.some(v=>v.VehicleID == row.VehicleID)) return invalid();
    if (row.Liters <= 0 || row.EndDate < row.StartDate) return invalid();
    if (name === 'reservations' && rows.some(r=>r.VehicleID === row.VehicleID &&
        r.StartDate <= row.EndDate && r.EndDate >= row.StartDate)) return invalid();
    rows.push({...row,[id]:db.next++});
  } else if (options.method === 'DELETE') {
    const target = Number(url.searchParams.get('id'));
    if (name === 'vehicles' && Object.keys(ids).some(t=>t !== name &&
        db[t].some(r=>r.VehicleID == target))) return invalid();
    db[name] = rows.filter(r=>r[id] !== target);
  } else {
    const query = (url.searchParams.get('search') || '').toLowerCase();
    return Response.json(rows.filter(row=>!query || Object.values(row).some(
      value=>String(value).toLowerCase().includes(query))).map(row=>{
      const vehicle = db.vehicles.find(v=>v.VehicleID == row.VehicleID);
      const driver = db.drivers.find(d=>d.DriverID == row.DriverID);
      return {...row,Make:vehicle?.Make,Model:vehicle?.Model,DriverName:driver?.Name};
    }));
  }
  localStorage.setItem(key, JSON.stringify(db));
  return Response.json({success:true});
}

async function fleetRequest(path, options={}) {
  const response = useBrowserStorage ? localRequest(path,options) : await fetch(path,options);
  if (options.method || !response.ok) return response;
  // The existing tables and dropdowns interpolate these values into HTML.
  const rows = await response.json();
  for (const row of rows) {
    for (const [key,value] of Object.entries(row)) {
      if (key.endsWith('ID')) row[key] = Number(value);
      else if (typeof value === 'string') row[key] = value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    }
  }
  return Response.json(rows);
}

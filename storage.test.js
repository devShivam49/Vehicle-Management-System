const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const store = new Map();
const context = vm.createContext({window:{},localStorage:{getItem:k=>store.get(k) ?? null,setItem:(k,v)=>store.set(k,v)},URL,Response});
vm.runInContext(fs.readFileSync('storage.js','utf8'),context);
const request = context.fleetRequest;
const read = async name=>(await request('/api/'+name+'.php')).json();
const add = (name,row)=>request('/api/'+name+'.php',{method:'POST',body:JSON.stringify(row)});
const remove = (name,id)=>request('/api/'+name+'.php?id='+id,{method:'DELETE'});
require('node:test')('fleet flows',async()=>{
  new vm.Script(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]);
  const car={make:'Test',model:'A',vin:'123',regNo:'ABC',year:'2025'};
  assert.ok((await add('vehicles',car)).ok);
  assert.equal((await (await request('/api/vehicles.php?search=abc')).json()).length,1);
  assert.equal((await add('vehicles',car)).status,400);
  let id=2;
  for(const name of ['maintenance','trips','inventory','compliance','reservations','fuel','fuel']){
    assert.ok((await add(name,{VehicleID:'1',DriverID:'1',Liters:'10',Odometer:String(id*100),StartDate:'2026-01-01',EndDate:'2026-01-02'})).ok);
    assert.equal((await read(name))[0].Model,'A');
    id++;
  }
  assert.equal((await read('trips'))[0].DriverName,'Driver 1');
  assert.equal((await read('fuel_efficiency'))[0].KmPerLiter,10);
  assert.equal((await read('maintenance_costs')).length,1);
  assert.equal((await remove('vehicles',1)).status,400);
  id=2;
  for(const name of ['maintenance','trips','inventory','compliance','reservations','fuel','fuel']){
    assert.ok((await remove(name,id++)).ok);
  }
  assert.ok((await remove('vehicles',1)).ok);
  assert.equal((await read('vehicles')).length,0);
});


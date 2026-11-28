import test from 'node:test';
import assert from 'node:assert/strict';
import {validateIdentity} from '../lib/student-profile.ts';
test('identity accepts Indonesian name and preserves leading zero in NIM',()=>{assert.equal(validateIdentity('  Ahmad Ali  ','00123456',7),null);});
test('identity rejects short name, invalid NIM and group outside ASC',()=>{for(const a of [['A','123456',1],['Nama','12ab56',1],['Nama','123456',0],['Nama','123456',8],['Nama','123456',1.5]] as const)assert.notEqual(validateIdentity(a[0],a[1],a[2]),null);});
test('identity validation accepts Arabic name and rejects excessive length',()=>{assert.equal(validateIdentity('أحمد علي','123456789',2),null);assert.notEqual(validateIdentity('a'.repeat(101),'123456',2),null);});

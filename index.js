const _ = require('lodash');

// Laboratorio 14 - Seguridad en Aplicaciones Software
// Universidad César Vallejo
// Análisis de dependencias de terceros

const estudiantes = [
    { nombre: 'Carlos', nota: 16 },
    { nombre: 'Maria', nota: 19 },
    { nombre: 'Luis', nota: 15 },
    { nombre: 'Ana', nota: 18 }
];

const ordenados = _.orderBy(
    estudiantes, ['nota'], ['desc']
);

console.log('LABORATORIO 14 - SEGURIDAD DE DEPENDENCIAS');
console.log('-----------------------------------------');
console.log('Version de lodash:', _.VERSION);
console.log('Estudiantes ordenados por nota:');
console.table(ordenados);
console.log('Promedio:', _.meanBy(estudiantes, 'nota'));
console.log('Ejecucion finalizada correctamente.');

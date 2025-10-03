let trabajadores=[
    {nombre:"Juan", edad:20},
    {nombre:"JUlian",edad:30},
    {nombre:"Marcela",edad:19}
];

function obtenerNombres(array){
    return array.map(est=>est.nombre);
};

console.log(obtenerNombres(trabajadores))
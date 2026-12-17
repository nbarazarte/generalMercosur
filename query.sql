--*******************************JUNIO 2026 *****************************************
SELECT rrhh.fn_insertar_pagos_quincena('2026-06-12',  ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-06-12'
        ORDER BY id ASC
    ));

	
SELECT rrhh.fn_insertar_pagos_quincena('2026-06-30', ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-06-30'
        ORDER BY id ASC
    ));

--*******************************JULIO 2026 *****************************************
SELECT rrhh.fn_insertar_pagos_quincena('2026-07-13', ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-07-13'
        ORDER BY id ASC
    ));
	
SELECT rrhh.fn_insertar_pagos_quincena('2026-07-28', ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-07-28'
        ORDER BY id ASC
    ));

--*******************************AGOSTO 2026 *****************************************	
SELECT rrhh.fn_insertar_pagos_quincena('2026-08-14',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-08-14'
        ORDER BY id ASC
    ));
	
SELECT rrhh.fn_insertar_pagos_quincena('2026-08-27',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-08-27'
        ORDER BY id ASC
    ));

--*******************************SEPTIEMBRE 2026 *****************************************		
SELECT rrhh.fn_insertar_pagos_quincena('2026-09-11',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-09-11'
        ORDER BY id ASC
    ))
	
SELECT rrhh.fn_insertar_pagos_quincena('2026-09-28',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-09-28'
        ORDER BY id ASC
    ))

--*******************************OCTUBRE 2026 *****************************************		
SELECT rrhh.fn_insertar_pagos_quincena('2026-10-14',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-10-14'
        ORDER BY id ASC
    ))
	
SELECT rrhh.fn_insertar_pagos_quincena('2026-10-28',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-10-28'
        ORDER BY id ASC
    ))

--*******************************NOVIEMBRE 2026 *****************************************	
SELECT rrhh.fn_insertar_pagos_quincena('2026-11-13',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-11-13'
        ORDER BY id ASC
    ))
	
SELECT rrhh.fn_insertar_pagos_quincena('2026-11-26',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-11-26'
        ORDER BY id ASC
    ))

--*******************************DICIEMBRE 2026 *****************************************	
SELECT rrhh.fn_insertar_pagos_quincena('2026-12-15',ARRAY(
        SELECT id
        FROM public.tbl_usuarios
        WHERE id NOT IN (1, 93, 96, 76, 83, 59, 73, 91, 58, 98, 85, 63)
          AND dmt_fecha_ingreso < '2026-11-13'
        ORDER BY id ASC
    ))

	
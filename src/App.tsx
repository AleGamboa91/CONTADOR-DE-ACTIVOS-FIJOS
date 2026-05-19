import React, { useState } from 'react';

export default function App() {
  const [selectedCandidate, setSelectedCandidate] = useState('antony');
  const [activeTab, setActiveTab] = useState('compliance');
  const [expandedStrength, setExpandedStrength] = useState<number | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<number | null>(null);
  
  // Datos globales de los candidatos, incluyendo las 6 preguntas de la entrevista STAR resueltas de forma íntegra
  const candidates = {
    antony: {
      name: "Antony Albert Sánchez Notario",
      initial: "A",
      role: "Encargado de Activo Fijo",
      title: "Licenciado en Contaduría",
      cvUrl: "/cv-antony.pdf",
      university: "Universidad Autónoma del Carmen",
      score: 87.00,
      status: "VIABLE CON PLAN DE DESARROLLO",
      riskLevel: "Bajo / Operación Segura",
      riskColor: "bg-emerald-600",
      riskTextColor: "text-emerald-700",
      experienceYears: 15,
      location: "Cd. del Carmen, Campeche",
      email: "asancheznotario@yahoo.com",
      phone: "9381690834",
      summary: "Perfil 100% contable-fiscal. Domina de forma nativa la NIF C-6, NIC 16, cálculo de depreciaciones, amortizaciones de AFEs y defensa ante auditorías externas. Neutraliza riesgos fiscales desde el día uno.",
      compliance: [
        { cat: "Escolaridad", req: "Licenciatura", max: "15 (+2)", score: 15.00, status: "Cumplido", desc: "Acredita título profesional universitario en Contaduría." },
        { cat: "Especialidad", req: "Administración / Cs. Económicas / Contaduría", max: 10, score: 10.00, status: "Cumplido", desc: "Licenciatura en Contaduría (Alineación exacta)." },
        { cat: "Experiencia", req: "4 años mínimos", max: "25 (+2)", score: 27.00, status: "Superado", desc: "15 años de trayectoria en el sector Oil & Gas (Incluye +2 bono)." },
        { cat: "Cursos", req: "Reformas Fiscales, Finanzas, SGI, Inglés, etc.", max: 15, score: 0.00, status: "Brecha", desc: "Posee los conocimientos prácticos demostrados, pero carece de constancias externas." },
        { cat: "Documentos", req: "Título y Cédula Profesional", max: 15, score: 15.00, status: "Cumplido", desc: "Validado, cuenta con Título y Cédula Profesional." },
        { cat: "Competencias", req: "Control y manejo de inventarios", max: 20, score: 20.00, status: "Cumplido", desc: "Validación funcional sólida en cálculo de depreciaciones y capitalizaciones." },
      ],
      strengths: [
        {
          id: 1,
          title: "Regularización Contable y Gestión de Bajas",
          req: "Mantener en orden los registros de activo fijo.",
          starQuote: "Hubo un caso en una revisión de auditoria donde se revisó los registros contables de la empresa sobre el activo fijo, y en la revisión física el activo no estaba físicamente, identificamos que el equipo se había dado de baja, sin embargo, en los registros contables no se encontraba registrado esa baja. Paso siguiente fue, registrar la baja en libros, y hacer los ajustes de cancelación o reversas de las depreciaciones registradas, posteriores a la fecha de la baja del equipo, como no se podían mover los registros financieros por ejemplo de 2024, se realizó al inicio del ejercicio 2025.",
          level: "Avanzado",
          impact: "Garantiza que la contabilidad refleje con exactitud la existencia física de los activos fijos, evitando el arrastre de depreciaciones ficticias y multas fiscales corporativas."
        },
        {
          id: 2,
          title: "Capitalización de Proyectos Especiales (AFEs)",
          req: "Controlar el activo fijo y capturar/registrar datos contables.",
          starQuote: "Para el caso de las capitalizaciones lo que hacíamos era verificar con el área de operaciones si el proyecto ya se había finalizado, después descargaba el reporte de las ordenes de compras generadas, se comenzaba a cotejar las órdenes de compra contra el saldo de las facturas del sistema, una vez verificada la información de que las órdenes de compra coinciden con las facturas se procedía a llenar el formato de Capitalización, donde el gerente del proyecto, supervisor de contabilidad y yo, firmábamos para protocolizar la capitalización e iniciar el proceso de amortización contable... Se sacaba el saldo del proyecto de la cuenta de construcción en proceso, se enviaba a la cuenta de activo fijo, para posteriormente aplicar la amortización.",
          level: "Avanzado",
          impact: "Asegura la transición fluida y certificada del gasto operativo de construcción hacia la amortización del activo fijo en balance patrimonial, disminuyendo riesgos de fiscalización."
        },
        {
          id: 3,
          title: "Fiscalización Internacional y Control de Pedimentos",
          req: "Control de activos fijos por compañía y cumplimiento regulatorio.",
          starQuote: "Normalmente cuando son equipos de alto valor, se compran en el extranjero, encontramos el caso de que las facturas no cumplían con los requisitos fiscales vigentes, se le solicito el cambio de factura al proveedor... Asimismo, lo que se hacía era confirmar con el área operativa si estaban todo correcto con el equipo solicitado, si cumplía con las especificaciones técnicas, así como el pedimento correspondiente y sobre todo que la factura cumpliera con los detalles de la orden de compra...",
          level: "Avanzado",
          impact: "Reduce los riesgos de contrabando o multas por comercio exterior al validar que cada activo físico extranjero en patio u operación coincida plenamente con su pedimento de importación."
        },
        {
          id: 4,
          title: "Defensa e Interacción ante Auditorías Financieras",
          req: "Atender requerimientos del departamento de Contraloría.",
          starQuote: "Referentes a las auditorias, normalmente se van a los importes o partidas con alto valor, en estos casos, es documentarse con la factura correspondiente al activo y demostrar a los auditores el Monto Original de la Inversión, así las tablas de depreciación correspondiente del equipo. Algunos auditores, solicitan del pago de la factura, para comprobar que no sea una operación ficticia",
          level: "Avanzado",
          impact: "Garantiza un blindaje institucional frente a auditorías externas (SAT, despachos internacionales), certificando documentalmente el origen del capital y la veracidad de la inversión."
        }
      ],
      risks: [
        {
          id: "risk1",
          category: "Documental / Formación",
          title: "Ausencia de Constancias de Cursos Certificados",
          level: "Medio-Bajo",
          description: "El candidato no presenta diplomas físicos de cursos requeridos (Reformas Fiscales, Introducción a las Finanzas).",
          mitigation: "Mitigado al 100% por su formación académica como Licenciado en Contaduría y su constante actualización práctica. Domina explícitamente la NIF C-6 y la NIC 16 sobre la vida útil de los activos fijos."
        },
        {
          id: "risk2",
          category: "Sistemas Informáticos",
          title: "Software sin Certificación Externa",
          level: "Bajo",
          description: "Conocimiento empírico de plataformas integrales como SAP y Contpaq por uso continuo en el puesto de trabajo.",
          mitigation: "Acreditado mediante el historial operativo en empresas transnacionales (COSL y Paratus Jack Up) donde operó con sistemas de conciliación, facturación electrónica y ERPs de control."
        },
        {
          id: "risk3",
          category: "Tamaño de Organización",
          title: "Volumen de Plantilla en CV no Especificado",
          level: "Informativo",
          description: "No se detalla explícitamente en el CV el número de colaboradores de sus anteriores empresas (perfil pide +500 trabajadores).",
          mitigation: "Ambas firmas del sector Oil & Gas donde ejerció (COSL y Paratus) son compañías globales con miles de colaboradores y control de activos fijos de alta complejidad."
        }
      ],
      fit: {
        scoreDepreciation: 100,
        scoreFiscal: 95,
        scoreCapex: 90,
        scoreErp: 85,
        conclusion: "Antony reduce significativamente el tiempo de onboarding en sistemas financieros y elimina riesgos fiscales de auditoría que perfiles meramente operativos (como ingenierías) suelen arrastrar por falta de teoría contable."
      },
      fullStarInterview: [
        {
          num: 1,
          title: "Control Físico de Campo vs. Registro Contable de Inventarios",
          desc: "Su trayectoria profesional demuestra un sólido perfil como Licenciado en Contaduría y Controlador de Costos, procesando registros, depreciaciones y conciliaciones desde oficina. Descríbame una situación real en la que haya identificado que el inventario teórico de activos fijos en libros contables presentaba discrepancias frente a la existencia física en los almacenes, patios o plataformas operativas de la compañía. ¿Cómo procedió?",
          response: "Hubo un caso en una revisión de auditoria donde se revisó los registros contables de la empresa sobre el activo fijo, y en la revisión física el activo no estaba físicamente, identificamos que el equipo se había dado de baja, sin embargo, en los registros contables no se encontraba registrado esa baja. Paso siguiente fue, registrar la baja en libros, y hacer los ajustes de cancelación o reversas de las depreciaciones registradas, posteriores a la fecha de la baja del equipo, como no se podían mover los registros financieros por ejemplo de 2024, se realizó al inicio del ejercicio 2025."
        },
        {
          num: 2,
          title: "Gestión de Inventarios Patrimoniales en Organizaciones de Gran Escala",
          desc: "El control ágil de activos exige interactuar con estructuras organizacionales robustas y dinámicas. Comparta un escenario, ya sea en COSL México o Paratus Jack Up, donde la gran cantidad de personal involucrado en los movimientos diarios de activos (superintendentes, almacenes, compras) o la dispersión del proyecto haya puesto en riesgo el ordenamiento de los expedientes patrimoniales o la codificación contable del inventario. ¿Cómo lideró el control interno?",
          response: "Encontré el caso de que algunos registros contables no tenían asignado el código correcto del activo fijo, ya que el sistema contable si tenía registrado el equipo, sin embargo, al momento de sacar el reporte de ese activo, no se encontraba registrado, acción realizada, fue revisar la factura, orden de compra para verificar que el importe si correspondía al activo, al estar seguros de la información, lo que se hizo posteriormente fue hacer la reclasificación del activo a la codificación correspondiente, como era de meses anteriores, se realizó en el mes donde se identificó la discrepancia, por ejemplo de marzo 2025, se identificó hasta mayo 2025, se hizo la reclasificación hasta mayo 2025"
        },
        {
          num: 3,
          title: "Autonomía en Actualización Normativa y Cambios Fiscales",
          desc: "En su experiencia destaca un sólido manejo práctico en trámites fiscales ante el SAT, DIOT y declaraciones. Recuerde un cambio normativo o reforma fiscal reciente en México (por ejemplo, en las reglas de deducción, CFDI o tasas de depreciación acelerada) que haya impactado directamente el registro contable de los activos fijos de la empresa. A falta de un curso certificado externo reciente, ¿cómo gestionó su auto-capacitación y qué ajustes metodológicos ejecutó en los sistemas?",
          response: "La guía principal para la realización de la depreciación contable es la NIF C-6 y la NIC 16, donde señala que la depreciación se debe de calcular de acuerdo a la vida útil del bien. Así que usábamos las tasas de depreciación anual por ejemplo maquinaria y equipo del 10% anual, automóviles 25% anual, equipo de cómputo 30% entre otras. Hay empresas que en sus políticas tienen tasas de depreciaciones establecidas a las cuales hay que apegarse."
        },
        {
          num: 4,
          title: "Capitalización de Proyectos y Depreciación de Activos (AFEs)",
          desc: "En su puesto como Controlador de Costos en Paratus Jack Up, fue responsable del registro de depreciaciones contables de Activos Fijos y AFEs, así como de preparar la información para su capitalización. Descríbame un caso específico donde el proceso de capitalización de un activo o proyecto especial (AFE) presentaba inconsistencias o errores de codificación presupuestal (CAPEX vs OPEX). ¿Qué pasos analíticos siguió para integrarlo pulcremente a los libros?",
          response: "Para el caso de las capitalizaciones lo que hacíamos era verificar con el área de operaciones si el proyecto ya se había finalizado, después descargaba el reporte de las ordenes de compras generadas, se comenzaba a cotejar las órdenes de compra contra el saldo de las facturas del sistema, una vez verificada la información de que las órdenes de compra coinciden con las facturas se procedía a llenar el formato de Capitalización, donde el gerente del proyecto, supervisor de contabilidad y yo, firmábamos para protocolizar la capitalización e iniciar el proceso de amortización contable. Se sacaba el saldo del proyecto de la cuenta de construcción en proceso, se enviaba a la cuenta de activo fijo, para posteriormente aplicar la amortización."
        },
        {
          num: 5,
          title: "Validación Presupuestal, Documentación Soporte y Conciliación",
          desc: "Usted cuenta con experiencia comprobada revisando costos en estados de resultados, validando centros de costos con superintendentes y conciliando cuentas con proveedores de servicios e insumos industriales. Descríbame una ocasión en la que identificó que un proveedor de activos o refacciones críticas estaba facturando con errores en los requisitos fiscales vigentes o sin los documentos soporte adecuados (órdenes de compra, recepciones de mercancía). ¿Cómo resolvió la conciliación?",
          response: "Normalmente cuando son equipos de alto valor, se compran en el extranjero, encontramos el caso de que las facturas no cumplían con los requisitos fiscales vigentes, se le solicito el cambio de factura al proveedor, puesto que no se le podía liquidar hasta que no tuviera completa su información. Asimismo, lo que se hacía era confirmar con el área operativa si estaban todo correcto con el equipo solicitado, si cumplía con las especificaciones técnicas, así como el pedimento correspondiente y sobre todo que la factura cumpliera con los detalles de la orden de compra. Algunas compras en territorio nacional, por ejemplo, el proveedor solicitaba anticipo de compra, lo cual generaba una factura, posteriormente el precio final del bien ya no era el mismo, por lo que le pedíamos al proveedor que hiciera una nueva factura con las especificaciones técnicas actuales y nos emitiera una Nota de crédito para cancelar el anticipo anterior y tener el saldo de acuerdo a la orden de compra en el sistema."
        },
        {
          num: 6,
          title: "Gestión y Defensa de Cierres Mensuales ante Auditorías Financieras",
          desc: "El puesto de Encargado de Activo Fijo requiere atender de forma directa los requerimientos del Contralor corporativo y del Sistema de Gestión Integral (SGI). Descríbame una experiencia donde los reportes de pérdidas y ganancias, provisiones de costos o cálculos de depreciación mensual de activos fijos bajo su responsabilidad hayan sido seleccionados para una auditoría financiera profunda (interna o externa). ¿Cómo organizó la evidencia para asegurar un dictamen sin observaciones?",
          response: "Referentes a las auditorias, normalmente se van a los importes o partidas con alto valor, en estos casos, es documentarse con la factura correspondiente al activo y demostrar a los auditores el Monto Original de la Inversión, así las tablas de depreciación correspondiente del equipo. Algunos auditores, solicitan del pago de la factura, para comprobar que no sea una operación ficticia."
        }
      ]
    },
    luis: {
      name: "Luis Jesus Falcon Ranero",
      initial: "L",
      role: "Encargado de Activo Fijo",
      title: "Ingeniería en Petróleo y Gas",
      cvUrl: "/cv-flavio.pdf",
      university: "Universidad del Valle de México",
      score: 78.75,
      status: "VIABLE CON PLAN DE DESARROLLO",
      riskLevel: "Medio / Requiere Onboarding Contable",
      riskColor: "bg-[#FFD100]",
      riskTextColor: "text-[#997E00]",
      experienceYears: 4,
      location: "Villahermosa, Tabasco",
      email: "ingluisfalcon@gmail.com",
      phone: "993-400-2652",
      summary: "Perfil extraordinario en control de campo, logística operativa de rigs y automatización de datos. Desarrolla tableros avanzados en Power BI, pero presenta limitaciones importantes de autonomía en transacciones contables puras y FIX.",
      compliance: [
        { cat: "Escolaridad", req: "Licenciatura / Ingeniería", max: "15 (+2)", score: 15.00, status: "Cumplido", desc: "Acredita título profesional universitario de Ingeniería." },
        { cat: "Especialidad", req: "Administración / Cs. Económicas / Contaduría", max: 10, score: 0.00, status: "Brecha", desc: "Ingeniería en Petróleo y Gas (Sin relación directa al área económico-administrativa)." },
        { cat: "Experiencia", req: "4 años mínimos", max: "25 (+2)", score: 25.00, status: "Cumplido", desc: "4 años continuos en gestión de activos en Parker Wellbore (Cumple requisito mínimo)." },
        { cat: "Cursos", req: "Reformas Fiscales, Finanzas, SGI, Inglés, etc.", max: 15, score: 3.75, status: "Parcial", desc: "Certificación 'Principles of Financial Accounting' cubre por afinidad el rubro de Finanzas." },
        { cat: "Documentos", req: "Título y Cédula Profesional", max: 15, score: 15.00, status: "Cumplido", desc: "Validado, cuenta con Título y Cédula Profesional (12652176)." },
        { cat: "Competencias", req: "Control y manejo de inventarios", max: 20, score: 20.00, status: "Cumplido", desc: "Validación funcional sólida en gestión de +1,500 activos y analítica en Power BI." },
      ],
      strengths: [
        {
          id: 1,
          title: "Control Físico y Trazabilidad de Activos de Gran Escala",
          req: "Controlar el activo fijo y mantener registros actualizados.",
          starQuote: "Anualmente se realizaba el conteo general de los activos fijos de las distintas líneas de negocio. Como parte operativa, era responsable de la planeación y la ejecución del conteo físico de herramientas de perforación, de activos de soporte para mantenimiento y de otros equipos tangibles utilizados en la operación... los conteos anuales se completaron en aproximadamente 4 semanas, mejorando la confiabilidad del inventario fisico, identificando activos obsoletos o fuera de uso...",
          level: "Alto",
          impact: "Asegura la veracidad física de las bases patrimoniales, previniendo el extravío de activos o desviaciones en auditorías mediante un plan estructurado de marcado y trazabilidad."
        },
        {
          id: 2,
          title: "Inteligencia de Datos y Automatización de KPIs",
          req: "Uso de sistemas informáticos de consulta y control.",
          starQuote: "Por iniciativa propia, desarrollé dashboards en Power Bl utilizando datos provenientes de TRACS. Los dashboards permitían visualizar indicadores como el porcentaje de utilización, la disponibilidad de herramientas y la comparación con activos similares en otros países. La solución permitió que supervisores y gerentes consultaran información crítica de manera más sencilla y visual, reduciendo la dependencia directa del sistema...",
          level: "Avanzado",
          impact: "Facilita la toma de decisiones ejecutivas en rotación, sobrecostos por almacenamiento e inversión de mantenimiento (overhaul), eliminando la dependencia de reportes manuales e ineficientes."
        },
        {
          id: 3,
          title: "Auditoría, Depuración y Desincorporación Patrimonial",
          req: "Mantener en orden los registros y definir estrategias con finanzas.",
          starQuote: "Se trabajó conjuntamente con Finanzas para validar el NBV (Net Book Value) de los activos y definir estrategias de disposición en función de antigüedad, utilización y condición física. Para soportar el proceso, se generaban documentos de baja (P2), reportes de condición por parte de las áreas operativas y validaciones físicas de herramientas...",
          level: "Alto",
          impact: "Optimiza la salud del balance general al dar de baja o reubicar legalmente activos inactivos o con 0% de uso, liberando espacio físico y reduciendo el costo administrativo de control."
        },
        {
          id: 4,
          title: "Control Documental de Comercio Exterior (Intercompany)",
          req: "Control de activos fijos por compañía y cumplimiento regulatorio.",
          starQuote: "Se involucraban las áreas de Logística, Finanzas y Tax para validar los precios de transferencia, los recobros intercompany y la documentación requerida para la salida legal de las herramientas del país... logrando mantener visibilidad y control sobre activos de distintas entidades corporativas operando simultáneamente en México...",
          level: "Alto",
          impact: "Garantiza el cumplimiento legal ante aduanas y autoridades fiscales mexicanas para activos fijos arrendados temporalmente desde el extranjero (EUA, Bulgaria), mitigando multas de comercio exterior."
        }
      ],
      risks: [
        {
          id: "risk1",
          category: "Especialidad / Contable",
          title: "Falta de Autonomía en Ajustes Financieros Puros",
          level: "Medio-Alto",
          description: "El candidato admite explícitamente no haber ejecutado cierres contables en libros ni la aplicación del tipo de cambio FIX.",
          mitigation: "Requiere supervisión directa de un Contador Senior durante los cierres de mes. Su función debe enfocarse en la conciliación operativa y física, entregando insumos limpios a Contraloría."
        },
        {
          id: "risk2",
          category: "Formación Fiscal",
          title: "Ausencia de Conocimiento de Reformas Fiscales",
          level: "Medio",
          description: "Su perfil es puramente de ingeniería operativa; no acredita formación fiscal en depreciaciones bajo la Ley del ISR mexicana.",
          mitigation: "Es indispensable asignarle un plan de capacitación inmediato durante su onboarding (Curso de Reformas Fiscales e inducción al marco impositivo local de la compañía)."
        },
        {
          id: "risk3",
          category: "Acreditaciones TI",
          title: "Certificaciones de Software no Formalizadas",
          level: "Bajo",
          description: "Desarrolló soluciones en Power BI y bases en Oracle de manera empírica, sin poseer diplomas de marcas de software.",
          mitigation: "Mitigado por la alta calidad técnica de los entregables y dashboards demostrados en su trayectoria dentro de Parker Wellbore, lo que valida su competencia informática real."
        }
      ],
      fit: {
        scoreDepreciation: 25,
        scoreFiscal: 30,
        scoreCapex: 80,
        scoreErp: 100,
        conclusion: "Luis es un excelente recurso para el orden físico del almacén y la visualización analítica. Sin embargo, no cuenta con autonomía fiscal; requiere trabajar en equipo con el área de contabilidad corporativa para concretar el procesamiento contable en libros."
      },
      fullStarInterview: [
        {
          num: 1,
          title: "Registro Contable y Cierre Mensual (Tipo de Cambio FIX)",
          desc: "En su trayectoria profesional se observa un sólido enfoque en la gestión de CAPEX y reportes de utilización en proyectos de perforación. Descríbame una situación real en la que haya tenido que asegurar que un inventario físico de activos fijos cuadrara exactamente con los registros contables de cierre de mes de la empresa, manejando diferentes monedas o aplicando formalmente el tipo de cambio FIX para el área de contraloría.",
          response: "Anualmente se realizaba el conteo general de los activos fijos de las distintas líneas de negocio. Como parte operativa, era responsable de la planeación y la ejecución del conteo físico de herramientas de perforación, de activos de soporte para mantenimiento y de otros equipos tangibles utilizados en la operación. Como parte de la preparación, coordinaba con los gerentes de linea la programación de actividades para evitar afectaciones a la operación, asignando personal con experiencia tanto en inventarios como en la identificación de herramientas. Previo al inicio del conteo, se validaba que el sistema tuviera actualizado el estatus operativo de los activos y, posteriormente, se generaban listados separados por línea de negocio para asignar responsabilidades y facilitar la conciliación física contra el sistema. Uno de los principales retos era el tiempo invertido en la identificación y marcado de herramientas, por lo que se implementó un plan anual de marcado y actualización de identificación física para mejorar la trazabilidad. Durante el proceso, también se priorizaban herramientas de alta utilización o en renta para reducir las diferencias derivadas de los movimientos operativos. Aunque mi responsabilidad no incluía la aplicación contable formal del tipo de cambio FIX ni el registro financiero final, si participaba directamente en la validación operativa de los activos y en la conciliación de diferencias físicas con los registros del sistema, información que posteriormente era utilizada por las áreas de Contraloría y Finanzas durante los cierres mensuales y las revisiones de activos. Como resultado, los conteos anuales se completaron en aproximadamente 4 semanas, mejorando la confiabilidad del inventario fisico, identificando activos obsoletos o fuera de uso para su disposición final y optimizando los espacios operativos mediante una mejor organización de herramientas y equipos."
        },
        {
          num: 2,
          title: "Transición de Control Operativo a Control Central por Compañía",
          desc: "Usted cuenta con experiencia gestionando y coordinando activos directamente asignados a líneas operativas y proyectos específicos en campo (como los pozos Spinini 1 EXP, Kakiwin 1 EXP, etc.). Cuénteme sobre una ocasión en la que tuvo que administrar o fiscalizar activos que pertenecían legalmente a diferentes entidades o sub-compañías de un grupo corporativo, atendiendo de manera directa los requerimientos específicos de un departamento de Contraloría central.",
          response: "Durante mi experiencia en el área de activos para las líneas de negocio de Drilling y Rentals (S&T y WC), parte importante de los activos físicos que operaban en México pertenecían legalmente a entidades del corporativo ubicadas en otros países, principalmente Estados Unidos y Bulgaria. Estos activos eran utilizados operativamente en proyectos y rigs en México bajo esquemas internos de renta entre compañías (intercompany). Mi responsabilidad estaba enfocada en el control operativo, ubicación física y trazabilidad de los activos dentro de las operaciones locales. Para ello, todos los movimientos de herramientas y equipos entre bases operativas, almacenes y rigs se registraban en Oracle mediante locaciones específicas previamente creadas en el sistema. En lugar de asignarse directamente por proyecto, el control se realizaba mediante cambios de locación, permitiendo mantener actualizado el estatus operativo y físico de cada activo sin requerir movimientos contables locales. Uno de los principales retos era asegurar que los activos físicamente operando en campo coincidieran con la información registrada en Oracle, especialmente durante inventarios físicos o auditorías internas. Cuando los equipos se encontraban en operación, era necesario coordinar visitas directamente en locación para realizar validaciones fisicas, identificar seriales, confirmar estatus y asegurar la correcta trazabilidad documental de los activos pertenecientes a entidades internacionales (pedimentos). Aunque mi función no contemplaba la ejecución de registros contables intercompany, sí colaboraba directamente proporcionando información operativa y validaciones físicas que eran utilizadas por Contraloría para mantener el control centralizado de los activos. Como resultado, se logró mantener visibilidad y control sobre activos de distintas entidades corporativas operando simultáneamente en México, reduciendo diferencias de ubicación, fortaleciendo la trazabilidad en Oracle y facilitando los procesos de auditoría e inventario físico en múltiples locaciones operativas."
        },
        {
          num: 3,
          title: "Gestión de Inventarios Masivos en Organizaciones Complejas",
          desc: "El control eficiente de activos fijos exige interactuar con estructuras organizacionales robustas y dinámicas. Comparta un escenario en su puesto como Administrador o Coordinador de Activos donde la magnitud de la plantilla laboral (personal de campo, almacenes, compras, proveedores) o la dispersión geográfica del proyecto haya condicionado, desafiado o complicado los procesos de toma física y orden de los expedientes patrimoniales. ¿Cómo lideró el control?",
          response: "Durante mi experiencia en el área de activos, las operaciones de perforación mantenían una dinámica relativamente controlada, ya que los movimientos de herramientas y equipos hacia los rigs se planificaban y documentaban previamente. Sin embargo, las líneas de negocio de Rentals (S&T y WC) representaban un reto mayor debido a la alta rotación de herramientas, los movimientos constantes entre locaciones y los envíos urgentes fuera de horario de oficina, con equipos entrando y saliendo continuamente cada 5 a 10 días. Mi responsabilidad consistía en mantener la trazabilidad y control operativo de los activos para asegurar que los registros en sistema reflejaran correctamente la ubicación y estatus de las herramientas, evitando diferencias durante inventarios físicos, auditorías o revisiones operativas. Adicionalmente, era necesario mantener el flujo operativo sin afectar las oportunidades de negocio derivadas de envíos urgentes o movimientos operativos de último momento. Para lograrlo, se fortalecieron los controles desde el punto de salida de las herramientas y equipos. Cada movimiento debía documentarse correctamente, incluyendo los números de serie, el estatus, la ubicación y el soporte de salida. En las líneas de Rentals se implementaron controles adicionales, como notificaciones de salida, validaciones operativas y aprobaciones mediante firmas, para asegurar la trazabilidad de los movimientos, incluso fuera del horario laboral. Como parte de los aprendizajes obtenidos durante los primeros conteos generales, se identificó la importancia de mantener un programa continuo de marcado de herramientas y capacitación al personal operativo y supervisores sobre el impacto de los registros en sistema. Esto permitió generar mayor disciplina en el control de los movimientos hacia operaciones en campo, mantenimiento y exportaciones. Gracias a estos controles preventivos y a la actualización constante de la información en el sistema, se logró mantener registros más confiables, reducir diferencias durante los conteos físicos y mejorar la ubicación y trazabilidad de los activos. Asimismo, se realizaron inventarios de manera más eficiente y ordenada, sin afectar la continuidad operativa de las líneas de negocio."
        },
        {
          num: 4,
          title: "Control de Presupuestos y Conciliaciones de Activos (CAPEX)",
          desc: "En su experiencia destaca el control de CAPEX administrando presupuestos anuales significativos (ej. $2.04M USD) y colaborando con Cuentas por Pagar (AP). Descríbame una situación en la que identificó una desviación presupuestal crítica, un pago duplicado o un error de conciliación financiera durante la validación de activos fijos. ¿Qué pasos analíticos ejecutó junto con el equipo financiero para resolverlo?",
          response: "Durante el seguimiento operativo y administrativo de activos y servicios relacionados con el mantenimiento mayor (overhaul) de equipos, se detectó un caso en el que una orden de compra fue recibida administrativamente y procesada para su pago antes de que el equipo fuera entregado físicamente y validado por el área técnica correspondiente. Mi participación consistió en apoyar en la validación e investigación del flujo documental y operativo para entender cómo se había generado la recepción anticipada de la orden de compra, así como identificar los puntos de control que debian fortalecerse para evitar impactos futuros en conciliaciones y validaciones financieras. Como parte del análisis, primero se revisó con el área de almacén el motivo por el cual la orden había sido registrada en el sistema sin contar aún con la validación física y técnica del equipo. Durante la revisión se identificó que el almacén había actuado con base en instrucciones previamente recibidas de AP. Posteriormente, se validó la trazabilidad de la información mediante correos electrónicos y el seguimiento documental para comprender el flujo completo de aprobación. Tras la revisión entre las áreas involucradas, se identificó que el proceso no contemplaba un punto formal de validación por parte del área de mantenimiento antes de proceder a la recepción administrativa de la orden. Como resultado de esta situación, se trabajó en la actualización de procedimientos y controles para asegurar que futuras recepciones de órdenes de compra relacionadas con overhaul o servicios técnicos requirieran una validación operativa previa antes de continuar con los procesos administrativos y financieros. Gracias a esta revisión, se fortalecieron los controles internos entre almacén, mantenimiento y AP, lo que redujo el riesgo de recepciones anticipadas o de inconsistencias documentales en futuras validaciones de activos y de servicios de mantenimiento mayor."
        },
        {
          num: 5,
          title: "Depuración, Auditoría de Estatus y Disposición de Activos Fijos",
          desc: "Usted ha conducido análisis profundos sobre volúmenes masivos de activos (más de 2,000 unidades de renta), identificando bajos porcentajes de uso activo y estructurando planes de disposición final o exportación. Hábleme sobre los desafíos técnicos y de registro documental que enfrentó en un proyecto similar para asegurar que el estatus legal e histórico de los activos fijos reflejara fielmente su baja o reubicación internacional sin afectar los inventarios base de la empresa.",
          response: "Durante mi experiencia administrando activos para distintas líneas de negocio, comencé a identificar que los registros de herramientas y equipos dentro del sistema TRACS eran considerablemente amplios, incluyendo activos pertenecientes tanto a operaciones activas como a líneas de negocio que ya no se encontraban operando. Aprovechando las capacidades de análisis del sistema y herramientas como Excel, decidi realizar una revisión más profunda sobre utilización, antigüedad, historial de mantenimiento y estatus operativo de los activos. El objetivo principal era identificar activos obsoletos, de baja utilización o sin movimiento operativo que pudieran representar costos innecesarios de almacenamiento, mantenimiento o control administrativo. Adicionalmente, era necesario asegurar que cualquier proceso de baja, disposición o reubicación internacional se realizara manteniendo la trazabilidad documental y sin afectar la integridad de los inventarios. Como parte del análisis, se revisaron indicadores de utilización, fechas de adquisición, historial de mantenimiento y registros operativos, identificando incluso activos con 0% de utilización en los últimos 5 años, incluidos activos pertenecientes a líneas de negocio aún activas. Una vez identificados los hallazgos, se presentaron los resultados a la gerencia y, posteriormente, a las distintas líneas operativas para validar las condiciones reales, la necesidad operativa y la viabilidad de disposición. Posteriormente, se trabajó conjuntamente con Finanzas para validar el NBV (Net Book Value) de los activos y definir estrategias de disposición en función de antigüedad, utilización y condición física. Para soportar el proceso, se generaban documentos de baja (P2), reportes de condición por parte de las áreas operativas y validaciones físicas de herramientas. En los casos donde existia oportunidad de reutilización internacional, también se validaba la necesidad operativa de dichos activos en otros países antes de proceder con exportaciones. Para ello, se analizaban factores como valor de la herramienta, costos logísticos y viabilidad económica del movimiento. Adicionalmente, se involucraban las áreas de Logística, Finanzas y Tax para validar los precios de transferencia, los recobros intercompany y la documentación requerida para la salida legal de las herramientas del país. Como resultado, se logró identificar y depurar una cantidad significativa de activos obsoletos o sin uso, mejorando la visibilidad real de los inventarios, optimizando los espacios operativos y fortaleciendo el control documental de los activos en uso."
        },
        {
          num: 6,
          title: "Modernización de Reportes, Inteligencia de Datos y KPIs",
          desc: "El perfil del puesto busca la automatización y consulta constante mediante sistemas informáticos integrales. Recuerde una situación específica en la que los reportes o flujos previos de registros de activos fijos en su unidad de negocio eran ineficientes, dispersos o manuales, y usted decidió estructurar y modelar de manera proactiva una solución automatizada utilizando herramientas analíticas (como Power Query o Power BI) para elevar la visibilidad financiera.",
          response: "Durante mi tiempo administrando activos y herramientas para distintas líneas de negocio, el principal sistema utilizado para consultar información operativa y de activos era TRACS. Sin embargo, debido a procesos de reestructuración organizacional, varias posiciones operativas y administrativas fueron ocupadas por personal que no tenía experiencia previa utilizando el sistema, lo que dificultaba el acceso a información clave para la toma de decisiones relacionadas con utilización y disponibilidad de herramientas. Identifiqué la necesidad de facilitar el acceso a información operativa relevante sin depender completamente del conocimiento técnico del sistema TRACS. El objetivo era mejorar la visibilidad sobre la utilización de activos, rotación de herramientas y capacidad operativa disponible para apoyar una mejor toma de decisiones en las distintas líneas de negocio. Por iniciativa propia, desarrollé dashboards en Power Bl utilizando datos provenientes de TRACS. Los dashboards permitían visualizar indicadores como el porcentaje de utilización, la disponibilidad de herramientas y la comparación con activos similares en otros países. La solución permitió que supervisores y gerentes consultaran información crítica de manera más sencilla y visual, reduciendo la dependencia directa del sistema y facilitando el análisis operativo. Adicionalmente, el análisis permitió identificar casos en los que existían múltiples herramientas del mismo tipo con baja utilización o con condiciones operativas deficientes. Con base en esta información, se impulsaron decisiones relacionadas con la rotación de activos, la priorización de mantenimientos y la ejecución de overhauls en herramientas que requerían su recuperación operativa para incrementar la capacidad disponible. Como resultado, se incrementó la visibilidad operativa de los activos, lo que mejoró la utilización y la rotación de herramientas entre las operaciones. Asimismo, la información permitió tomar decisiones más oportunas sobre el mantenimiento y la recuperación de equipos, lo que contribuyó a reducir riesgos operativos y eventos de NPT relacionados con herramientas en condiciones deficientes."
        }
      ]
    }
  };

  const handleCandidateChange = (candidateKey) => {
    setSelectedCandidate(candidateKey);
    setExpandedStrength(null);
    setSelectedRisk(null);
  };

  const current = candidates[selectedCandidate];

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-gray-700 font-sans p-4 md:p-8 selection:bg-[#FFD100]/30 selection:text-black font-sans">

      
      {/* HEADER PRINCIPAL */}
      <header className="glass-panel max-w-6xl mx-auto mb-8 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFD100] to-transparent opacity-60"></div>
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#FFD100]/15 hidden rounded-full"></div>
        
        <div className="relative z-10">
          <span className="text-[10px] font-semibold text-[#997E00] tracking-widest uppercase">Portal de Decisión — Adquisición de Talento</span>
          <h1 className="text-2xl md:text-3xl font-semibold text-black tracking-tight mt-1.5">Comparativa de Candidatos</h1>
          <p className="text-gray-500 text-sm mt-2 flex items-center gap-2">
            <span>Puesto a evaluar:</span>
            <span className="inline-flex items-center rounded-full bg-[#FFD100]/15 px-2.5 py-0.5 text-xs font-semibold text-[#997E00] border border-[#FFD100]/30">
              Encargado de Activo Fijo
            </span>
            <span className="text-gray-400">&middot; Administración y Finanzas (Energía)</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3 relative z-10">
          <button 
            onClick={() => handleCandidateChange('antony')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
              selectedCandidate === 'antony' 
                ? 'bg-[#FFD100]/15 text-[#997E00] border-[#FFD100]/40 shadow-md border-[#FFD100] ring-2 ring-[#FFD100] ring-1 ring-[#FFD100]/30' 
                : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200 hover:text-gray-900'
            }`}
          >
            Antony S. ({candidates.antony.score.toFixed(2)} pts)
          </button>
          <button 
            onClick={() => handleCandidateChange('luis')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
              selectedCandidate === 'luis' 
                ? 'bg-[#FFD100]/15 text-[#997E00] border-[#FFD100]/40 shadow-md border-[#FFD100] ring-2 ring-[#FFD100] ring-1 ring-[#FFD100]/30' 
                : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200 hover:text-gray-900'
            }`}
          >
            Luis F. ({candidates.luis.score.toFixed(2)} pts)
          </button>
        </div>
      </header>

      {/* COMPARTIVA GENERAL (KPI CARDS SIDE-BY-SIDE) */}
      <section className="max-w-6xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.keys(candidates).map((key) => {
          const cand = candidates[key];
          const isActive = selectedCandidate === key;
          return (
            <div 
              key={key}
              onClick={() => handleCandidateChange(key)}
              className={`p-6 rounded-2xl border transition-all duration-500 cursor-pointer relative overflow-hidden group ${
                isActive 
                  ? 'bg-white border-[#FFD100]/40' 
                  : 'bg-white border-gray-200 hover:bg-white/[0.04] hover:border-gray-300'
              }`}
            >
              {isActive && <div className="absolute inset-0 hidden"></div>}
              
              <div className="relative z-10 flex justify-between items-start mb-5">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-medium text-lg transition-colors ${
                    isActive ? 'bg-[#FFD100]/25 text-[#997E00] border border-[#FFD100]/40' : 'bg-gray-100 text-gray-500 border border-gray-200'
                  }`}>
                    {cand.initial}
                  </div>
                  <div>
                    <h3 className={`font-semibold text-[15px] transition-colors ${isActive ? 'text-black' : 'text-gray-900 group-hover:text-black'}`}>{cand.name}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{cand.title}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider block">Score</span>
                  <span className="text-xl font-semibold text-[#997E00] tracking-tight">{cand.score.toFixed(2)} <span className="text-[10px] text-gray-400 font-normal">/ 104</span></span>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-3 text-center text-[10px] bg-[#fafafa] p-3.5 rounded-xl border border-gray-200 mb-4">
                <div>
                  <span className="text-gray-400 block font-semibold uppercase tracking-wider">Experiencia</span>
                  <span className="text-gray-700 font-medium block mt-1">{cand.experienceYears} Años</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold uppercase tracking-wider">Ubicación</span>
                  <span className="text-gray-700 font-medium block mt-1 truncate px-1">{cand.location.split(',')[0]}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold uppercase tracking-wider">Estatus</span>
                  <span className="text-[#997E00] font-medium block mt-1 truncate">Viable</span>
                </div>
              </div>

              <p className="relative z-10 text-xs text-gray-500 leading-relaxed max-w-[95%]">
                {cand.summary}
              </p>
              
              <div className="relative z-10 mt-5 flex items-center justify-between">
                <a 
                  href={cand.cvUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${isActive ? 'bg-gray-900 text-white hover:bg-black hover:shadow-md' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'}`}
                >
                  Ver CV (PDF)
                </a>
                
                {isActive && (
                  <div className="flex items-center gap-2 text-[10px] text-[#997E00] font-medium justify-end">
                    <span className="uppercase tracking-widest">Inspeccionando</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD100] animate-pulse"></span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* DASHBOARD DE DETALLE DEL CANDIDATO SELECCIONADO */}
      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* TARJETA DEL CANDIDATO ACTIVO */}
        <section className="bg-white rounded-2xl border border-gray-200 p-7 flex flex-col justify-between shadow-[0_8px_30px_rgb(0,0,0,0.06)] h-fit relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD100]/5 hidden rounded-full"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-5 mb-7">
              <div className="w-16 h-16 bg-[#FFD100]/15 text-[#997E00] font-semibold text-3xl rounded-2xl flex items-center justify-center border border-[#FFD100]/30 shadow-sm">
                {current.initial}
              </div>
              <div>
                <span className="text-[10px] text-[#997E00] font-bold uppercase tracking-widest block mb-1">Inspección Activa</span>
                <h2 className="text-xl font-semibold text-black tracking-tight leading-tight">{current.name}</h2>
                <p className="text-sm text-gray-500 mt-0.5">{current.title}</p>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5">{current.university}</p>
              </div>
            </div>

            <hr className="border-gray-200 my-5" />

            <div className="space-y-5">
              <div>
                <span className="text-[10px] text-gray-400 uppercase block font-semibold tracking-widest mb-1.5">Contacto Directo</span>
                <span className="text-xs text-gray-700 font-medium block">{current.phone}</span>
                <span className="text-xs text-gray-500 block break-all mt-0.5">{current.email}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 uppercase block font-semibold tracking-widest mb-1.5">Mapeo de Trayectoria</span>
                <span className="text-xs text-gray-700 font-medium block">{current.experienceYears} años acreditados</span>
                <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{current.summary}</p>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 uppercase block font-semibold tracking-widest mb-1.5">Riesgo de Contratación</span>
                <div className="flex items-center gap-2 mt-1 bg-[#fafafa] w-fit px-3 py-1.5 rounded-lg border border-gray-200">
                  <span className={`w-2 h-2 rounded-full ${current.riskColor} `}></span>
                  <span className={`text-[11px] font-semibold uppercase tracking-wider ${current.riskTextColor}`}>{current.riskLevel}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-5 border-t border-gray-200">
            <div className="bg-[#FFD100]/15 text-[#997E00] p-4 rounded-xl border border-[#FFD100]/30">
              <h3 className="text-[10px] font-bold uppercase tracking-widest mb-1.5 opacity-90">Dictamen Estratégico</h3>
              <p className="text-xs leading-relaxed font-medium">
                {selectedCandidate === 'antony' 
                  ? "Sugerido para áreas contables de alta exigencia fiscal o auditorías. Demuestra sólida capacidad autónoma en cierres y pólizas." 
                  : "Sugerido para control operativo de campo, almacenes complejos y automatización analítica avanzada."}
              </p>
            </div>
          </div>
        </section>

        {/* CONTENEDOR DE TABS INTERACTIVOS */}
        <section className="lg:col-span-2 flex flex-col gap-6">
          
          {/* BOTONES INTERACTIVOS (TABS RESPONSIVAS) */}
          <div className="flex flex-nowrap overflow-x-auto md:flex-wrap gap-2 bg-white p-2 rounded-2xl border border-gray-200 scrollbar-none shadow-sm">
            <button
              onClick={() => setActiveTab('compliance')}
              className={`flex-1 min-w-[110px] px-3 md:px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap ${
                activeTab === 'compliance'
                  ? 'bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30 shadow-sm shadow-[#FFD100]/20'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
              }`}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Cumplimiento
            </button>
            <button
              onClick={() => setActiveTab('strengths')}
              className={`flex-1 min-w-[110px] px-3 md:px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap ${
                activeTab === 'strengths'
                  ? 'bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30 shadow-sm shadow-[#FFD100]/20'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
              }`}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              Fortalezas
            </button>
            <button
              onClick={() => setActiveTab('risks')}
              className={`flex-1 min-w-[110px] px-3 md:px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap ${
                activeTab === 'risks'
                  ? 'bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30 shadow-sm shadow-[#FFD100]/20'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
              }`}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              Brechas & Riesgos
            </button>
            <button
              onClick={() => setActiveTab('fit')}
              className={`flex-1 min-w-[110px] px-3 md:px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap ${
                activeTab === 'fit'
                  ? 'bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30 shadow-sm shadow-[#FFD100]/20'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
              }`}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
              Fit Técnico
            </button>
            <button
              onClick={() => setActiveTab('fullInterview')}
              className={`flex-1 min-w-[110px] px-3 md:px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap ${
                activeTab === 'fullInterview'
                  ? 'bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30 shadow-sm shadow-[#FFD100]/20'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
              }`}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
              Entrevista STAR
            </button>
          </div>

          {/* CONTENEDOR DINÁMICO */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 min-h-[420px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-64 h-64 bg-[#FFD100]/5 hidden rounded-full pointer-events-none"></div>
            
            {/* TAB 1: CUMPLIMIENTO AL PERFIL */}
            {activeTab === 'compliance' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center mb-6 relative z-10">
                  <h3 className="text-[17px] font-semibold text-black flex items-center gap-3">
                    <span className="w-1 h-5 bg-[#FFD100] rounded-full "></span>
                    Cumplimiento al Perfil
                  </h3>
                  <span className="text-[11px] text-gray-400 font-medium uppercase tracking-widest">Trazabilidad en Fuente</span>
                </div>

                {/* Score Summary Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-5 relative z-10">
                  <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm font-sans">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-widest block mb-2">Escolaridad & Especialidad</span>
                    <span className="text-3xl font-semibold text-[#997E00] block tracking-tight">
                      {selectedCandidate === 'antony' ? "25.00" : "15.00"} 
                      <span className="text-sm text-gray-400 font-medium"> / 25</span>
                    </span>
                    <span className={`text-[11px] font-medium mt-2 block ${selectedCandidate === 'antony' ? 'text-emerald-700' : 'text-red-700'}`}>
                      {selectedCandidate === 'antony' ? "Alineado al 100%" : "Brecha de Especialidad"}
                    </span>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm font-sans">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-widest block mb-2">Experiencia de Campo</span>
                    <span className="text-3xl font-semibold text-[#997E00] block tracking-tight">
                      {selectedCandidate === 'antony' ? "27.00" : "25.00"} <span className="text-sm text-gray-400 font-medium">/ 25</span>
                    </span>
                    <span className={`text-[11px] font-medium mt-2 block ${selectedCandidate === 'antony' ? 'text-emerald-700' : 'text-gray-500'}`}>
                      {selectedCandidate === 'antony' ? "+2 Bono por 15 años" : "Cumple el requisito mínimo"}
                    </span>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm col-span-2 md:col-span-1 font-sans">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-widest block mb-2">Competencias de Puesto</span>
                    <span className="text-3xl font-semibold text-[#997E00] block tracking-tight">20.00 <span className="text-sm text-gray-400 font-medium">/ 20</span></span>
                    <span className="text-[11px] text-emerald-700 font-medium mt-2 block">Validación funcional sólida</span>
                  </div>
                </div>

                {/* Table Data */}
                <div className="overflow-x-auto mt-8 relative z-10 border border-gray-200 rounded-xl bg-[#fafafa]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 text-[10px] text-gray-400 uppercase tracking-widest bg-white">
                        <th className="py-4 pl-4 font-semibold rounded-tl-xl">Categoría</th>
                        <th className="py-4 font-semibold">Requisito de Perfil</th>
                        <th className="py-4 text-center font-semibold">Pts Máx</th>
                        <th className="py-4 text-center font-semibold">Obtenido</th>
                        <th className="py-4 text-right pr-4 font-semibold rounded-tr-xl">Estatus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs">
                      {current.compliance.map((row, idx) => (
                        <tr key={idx} className="hover:bg-white transition-colors">
                          <td className="py-4 pl-4 font-semibold text-gray-700">{row.cat}</td>
                          <td className="py-4 pr-6 text-gray-500">
                            <span className="font-medium text-gray-700 block">{row.req}</span>
                            <span className="text-[11px] text-gray-400 mt-0.5 block">{row.desc}</span>
                          </td>
                          <td className="py-4 text-center text-gray-400 font-mono text-[11px]">{row.max}</td>
                          <td className="py-4 text-center text-[#997E00] font-semibold font-mono text-[13px]">{row.score.toFixed(2)}</td>
                          <td className="py-4 text-right pr-4">
                            <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider ${
                              row.status === 'Cumplido' || row.status === 'Superado' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 
                              row.status === 'Condicionado' || row.status === 'Parcial' ? 'bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30' : 'bg-red-50 text-red-700 border border-red-200'
                            }`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: FORTALEZAS DETALLADAS (STAR) */}
            {activeTab === 'strengths' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex justify-between items-center mb-6 relative z-10">
                  <h3 className="text-[17px] font-semibold text-black flex items-center gap-3">
                    <span className="w-1 h-5 bg-[#FFD100] rounded-full "></span>
                    Fortalezas Clave (Resumen STAR)
                  </h3>
                  <span className="text-[11px] text-gray-400 font-medium">Haz clic en una fortaleza para ver su evidencia</span>
                </div>

                <div className="grid grid-cols-1 gap-4 relative z-10">
                  {current.strengths.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => setExpandedStrength(expandedStrength === item.id ? null : item.id)}
                      className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer group ${
                        expandedStrength === item.id 
                          ? 'bg-white border-[#FFD100]/40 shadow-lg shadow-black/20' 
                          : 'bg-white border-gray-200 hover:bg-white/[0.04] hover:border-gray-300'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className={`font-semibold text-xs transition-colors ${expandedStrength === item.id ? 'text-[#997E00]' : 'text-gray-400 group-hover:text-[#997E00]/70'}`}>0{item.id}.</span>
                            <h4 className="font-semibold text-black text-[15px]">{item.title}</h4>
                          </div>
                          <p className="text-xs text-gray-500 mt-1.5 ml-7">Requisito: {item.req}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="px-2.5 py-1 rounded-md bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30 text-[10px] font-semibold uppercase tracking-wider">
                            {item.level}
                          </span>
                          <svg 
                            className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${expandedStrength === item.id ? 'transform rotate-180 text-[#997E00]' : 'group-hover:text-gray-700'}`} 

                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                          </svg>
                        </div>
                      </div>

                      {/* Expandable Section */}
                      {expandedStrength === item.id && (
                        <div className="mt-4 pt-4 border-t border-neutral-800/80 space-y-3">
                          <div>
                            <span className="text-[10px] text-[#997E00] font-bold uppercase block tracking-wider">Declaración Literal Extraída</span>
                            <blockquote className="text-xs text-gray-700 bg-white p-3 rounded-lg border-l-2 border-[#FFD100] italic leading-relaxed mt-1">
                              "{item.starQuote}"
                            </blockquote>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider">Impacto Real para Contraloría</span>
                            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.impact}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: MATRIZ DE RIESGOS Y BRECHAS */}
            {activeTab === 'risks' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center mb-6 relative z-10">
                  <h3 className="text-[17px] font-semibold text-black flex items-center gap-3">
                    <span className="w-1 h-5 bg-[#FFD100] rounded-full "></span>
                    Matriz de Riesgos y Brechas
                  </h3>
                  <span className="text-[11px] text-gray-400 font-medium">Haz clic en una brecha para ver su plan de mitigación</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
                  {current.risks.map((risk) => (
                    <div 
                      key={risk.id}
                      onClick={() => setSelectedRisk(selectedRisk === risk.id ? null : risk.id)}
                      className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 group ${
                        selectedRisk === risk.id 
                          ? 'bg-white border-[#FFD100]/40 shadow-lg shadow-black/20' 
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">{risk.category}</span>
                        <span className={`text-[9px] px-2 py-1 rounded-md font-semibold uppercase tracking-widest ${
                          risk.level === 'Medio-Alto' ? 'bg-red-50 text-red-700 border border-red-200' : 
                          risk.level === 'Medio' ? 'bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30' : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}>
                          {risk.level}
                        </span>
                      </div>
                      <h4 className="text-[15px] font-semibold text-gray-900 leading-tight group-hover:text-black transition-colors">{risk.title}</h4>
                      <p className="text-xs text-gray-500 mt-2.5 line-clamp-2 leading-relaxed">{risk.description}</p>
                      
                      {selectedRisk === risk.id ? (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <span className="text-[10px] text-emerald-700 font-semibold uppercase tracking-widest block mb-1">Plan de Mitigación Sugerido</span>
                          <p className="text-xs text-gray-700 leading-relaxed font-medium">{risk.mitigation}</p>
                        </div>
                      ) : (
                        <span className="text-[10px] text-[#997E00] font-medium block mt-3 text-right group-hover:text-[#997E00]">Ver Mitigación &rarr;</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: FIT TÉCNICO */}
            {activeTab === 'fit' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="mb-6 relative z-10">
                  <h3 className="text-[17px] font-semibold text-black flex items-center gap-3">
                    <span className="w-1 h-5 bg-[#FFD100] rounded-full "></span>
                    Fit Técnico Corporativo
                  </h3>
                  <p className="text-xs text-gray-500 mt-1.5 font-medium">Análisis profundo sobre la idoneidad del candidato frente a Contraloría.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                  
                  {/* Aspectos de Fit */}
                  <div className="space-y-5">
                    <div className="bg-white p-5 rounded-2xl border border-gray-200">
                      <h4 className="text-[14px] font-semibold text-[#997E00] flex items-center gap-2">
                        <svg className="w-4 h-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                        {selectedCandidate === 'antony' ? "Seguridad Fiscal y Normativa" : "Modelado Analítico de Datos"}
                      </h4>
                      <p className="text-xs text-gray-500 mt-2.5 leading-relaxed font-medium">
                        {selectedCandidate === 'antony' 
                          ? "Su formación pura en Contaduría y 15 años de experiencia aseguran que maneja de forma nativa regulaciones como la NIF C-6 y NIC 16. Esto garantiza auditorías limpias y registros patrimoniales sin retrasos o errores de conciliación fiscal."
                          : "Luis sobresale en la digitalización de reportes manuales e ineficientes de inventario hacia tableros interactivos en Power BI, lo que proporciona visibilidad de activos en tiempo real."
                        }
                      </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-gray-200">
                      <h4 className="text-[14px] font-semibold text-[#997E00] flex items-center gap-2">
                        <svg className="w-4 h-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                        {selectedCandidate === 'antony' ? "Enlace Corporativo de Alto Nivel" : "Trazabilidad de Activos en Campo"}
                      </h4>
                      <p className="text-xs text-gray-500 mt-2.5 leading-relaxed font-medium">
                        {selectedCandidate === 'antony' 
                          ? "Habituado a reportar a Contralores y Gerentes Financieros de firmas transnacionales (COSL y Paratus). Comprende exactamente el nivel de soporte documental exigido para las casas matrices."
                          : "Su perfil de ingeniería y su experiencia de campo en Parker Wellbore le permiten dialogar perfectamente con supervisores de obra para auditorías y toma de inventarios."
                        }
                      </p>
                    </div>
                  </div>

                  {/* Barras Métricas de Desempeño */}
                  <div className="bg-[#fafafa] p-6 rounded-2xl border border-[#FFD100]/20 flex flex-col justify-between">
                    <div>
                      <h4 className="text-[10px] font-semibold text-[#997E00] uppercase tracking-widest mb-6">Métricas de Idoneidad de Perfil</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-gray-500 font-medium">Depreciaciones & Control Contable</span>
                            <span className="text-[#997E00] font-semibold">{current.fit.scoreDepreciation}%</span>
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-[#FFD100] h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${current.fit.scoreDepreciation}%` }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-gray-500 font-medium">Fiscalización & Pedimentos Aduaneros</span>
                            <span className="text-[#997E00] font-semibold">{current.fit.scoreFiscal}%</span>
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-[#FFD100] h-full rounded-full transition-all duration-1000 ease-out delay-100" style={{ width: `${current.fit.scoreFiscal}%` }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-gray-500 font-medium">Control de CAPEX & Capitalizaciones</span>
                            <span className="text-[#997E00] font-semibold">{current.fit.scoreCapex}%</span>
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-[#FFD100] h-full rounded-full transition-all duration-1000 ease-out delay-200" style={{ width: `${current.fit.scoreCapex}%` }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-gray-500 font-medium">Sistemas Analíticos & Power BI</span>
                            <span className="text-[#997E00] font-semibold">{current.fit.scoreErp}%</span>
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-[#FFD100] h-full rounded-full transition-all duration-1000 ease-out delay-300" style={{ width: `${current.fit.scoreErp}%` }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 p-4 bg-[#FFD100]/5 rounded-xl border border-[#FFD100]/20 text-xs text-[#997E00] leading-relaxed font-medium">
                      <strong>Conclusión:</strong> <span className="opacity-80">{current.fit.conclusion}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: FORMULARIO DE ENTREVISTA STAR COMPLETO (SIN OMISIONES) */}
            {activeTab === 'fullInterview' && (
              <div className="space-y-6 animate-fadeIn relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6 border-b border-gray-200 pb-5">
                  <div>
                    <h3 className="text-[17px] font-semibold text-black flex items-center gap-3">
                      <span className="w-1 h-5 bg-[#FFD100] rounded-full "></span>
                      Formulario STAR Completo
                    </h3>
                    <p className="text-xs text-gray-500 mt-1.5 font-medium">Cuestionario oficial de validación técnica resuelto por el candidato.</p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-[#997E00] bg-[#FFD100]/15 border border-[#FFD100]/30 px-3 py-1.5 rounded-lg font-semibold uppercase tracking-widest">
                    <span>Respuestas Íntegras</span>
                  </div>
                </div>

                <div className="space-y-6 max-h-[500px] overflow-y-auto pr-3 custom-scrollbar">
                  {current.fullStarInterview.map((item) => (
                    <div key={item.num} className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4 hover:bg-white transition-colors">
                      <div className="flex items-start gap-4">
                        <span className="w-8 h-8 bg-[#FFD100]/15 text-[#997E00] border border-[#FFD100]/30 rounded-xl flex items-center justify-center font-semibold text-[13px] flex-shrink-0">
                          {item.num}
                        </span>
                        <div>
                          <h4 className="text-[15px] font-semibold text-black leading-snug">{item.title}</h4>
                          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed font-medium">{item.desc}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <span className="text-[10px] text-[#997E00] font-bold tracking-widest uppercase block mb-2">Respuesta Literal del Candidato</span>
                        <div className="text-[13px] text-gray-700 bg-[#fafafa] p-5 rounded-xl border border-gray-100 border-l-2 border-l-[#FFD100]/60 leading-relaxed whitespace-pre-wrap font-medium">
                          "{item.response}"
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* FOOTER ACCIONES */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center justify-between shadow-lg backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#FFD100] "></span>
              <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-widest">Análisis Técnico realizado por Motor Prometeo v2.5</p>
            </div>
          </div>

        </section>

      </main>

      

    </div>
  );
}

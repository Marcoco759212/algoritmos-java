export type Difficulty = 'Inicial' | 'Intermedio' | 'Desafío';

export type Lesson = {
  slug: string;
  title: string;
  module: string;
  duration: string;
  difficulty: Difficulty;
  theory: string[];
  code: string;
  steps: { label: string; detail: string; line: number; values: number[] }[];
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: string[];
};

export type Challenge = {
  id: string;
  title: string;
  topic: string;
  difficulty: Difficulty;
  prompt: string;
  starterCode: string;
  answer: string;
  hint: string;
};

export const modules: Module[] = [
  { id: 'fundamentos', title: 'Fundamentos', description: 'La brújula para pensar como un algoritmo.', lessons: ['big-o', 'busqueda-lineal'] },
  { id: 'busqueda', title: 'Buscar sin perderse', description: 'Reduce el espacio de posibilidades con intención.', lessons: ['busqueda-binaria'] },
  { id: 'ordenamiento', title: 'Poner orden', description: 'De los intercambios pacientes a dividir para vencer.', lessons: ['bubble-sort', 'merge-sort'] },
  { id: 'estructuras', title: 'Estructuras que recuerdan', description: 'Modela memoria, prioridades y caminos.', lessons: ['recursion', 'pilas-colas', 'arboles-recorridos'] },
];

export const lessons: Lesson[] = [
  {
    slug: 'big-o', title: 'Entender la complejidad Big O', module: 'Fundamentos', duration: '12 min', difficulty: 'Inicial',
    theory: [
      'Big O describe cómo crece el trabajo de un algoritmo cuando crece la entrada. No mide segundos exactos: dibuja una tendencia.',
      'Una búsqueda lineal revisa uno por uno: si hay n elementos, en el peor caso visita n. Decimos O(n). Una operación directa, como leer arr[0], se mantiene en O(1).',
      'Quédate con esta pregunta: “si duplico los datos, ¿qué pasa con mis pasos?”. Es una intuición más útil que memorizar una tabla.',
    ],
    code: `static int primero(int[] numeros) {
  return numeros[0]; // O(1)
}

static boolean contiene(int[] numeros, int objetivo) {
  for (int numero : numeros) { // O(n)
    if (numero == objetivo) return true;
  }
  return false;
}`,
    steps: [
      { label: 'Entrada', detail: 'Comenzamos con 6 elementos y un objetivo.', line: 1, values: [7, 2, 9, 4, 1, 6] },
      { label: 'Inspección', detail: 'El algoritmo mira el primer elemento.', line: 5, values: [7, 2, 9, 4, 1, 6] },
      { label: 'Avance', detail: 'No coincide. El cursor avanza una posición.', line: 6, values: [7, 2, 9, 4, 1, 6] },
      { label: 'Resultado', detail: 'Encontrado: cada paso fue constante, pero hubo hasta n pasos.', line: 7, values: [7, 2, 9, 4, 1, 6] },
    ],
  },
  {
    slug: 'busqueda-lineal', title: 'Búsqueda lineal', module: 'Fundamentos', duration: '10 min', difficulty: 'Inicial',
    theory: ['La búsqueda lineal recorre una colección desde el principio hasta encontrar el valor. Es simple, predecible y funciona aunque los datos estén desordenados.', 'Su mejor caso es O(1), cuando el objetivo está al frente. Su peor caso es O(n), cuando está al final o no existe.'],
    code: `static int buscar(int[] numeros, int objetivo) {
  for (int i = 0; i < numeros.length; i++) {
    if (numeros[i] == objetivo) {
      return i;
    }
  }
  return -1;
}`,
    steps: [
      { label: 'Inicio', detail: 'i comienza en 0.', line: 2, values: [11, 5, 8, 3, 14] },
      { label: 'Comparar', detail: 'Comparamos 11 con el objetivo 3.', line: 3, values: [11, 5, 8, 3, 14] },
      { label: 'Seguir', detail: 'Todavía no. i aumenta a 1 y continuamos.', line: 2, values: [11, 5, 8, 3, 14] },
      { label: 'Encontrar', detail: 'El valor 3 vive en el índice 3.', line: 4, values: [11, 5, 8, 3, 14] },
    ],
  },
  {
    slug: 'busqueda-binaria', title: 'Búsqueda binaria', module: 'Buscar sin perderse', duration: '14 min', difficulty: 'Intermedio',
    theory: ['La búsqueda binaria exige un arreglo ordenado. En cada paso descarta la mitad que no puede contener el objetivo.', 'Su crecimiento es O(log n): duplicar la entrada solo añade un paso. El precio de esta velocidad es mantener los datos ordenados.'],
    code: `static int buscar(int[] a, int objetivo) {
  int izquierda = 0, derecha = a.length - 1;
  while (izquierda <= derecha) {
    int medio = (izquierda + derecha) / 2;
    if (a[medio] == objetivo) return medio;
    if (a[medio] < objetivo) izquierda = medio + 1;
    else derecha = medio - 1;
  }
  return -1;
}`,
    steps: [
      { label: 'Rango', detail: 'Miramos todo el arreglo ordenado.', line: 2, values: [2, 4, 7, 9, 12, 18, 21] },
      { label: 'Mitad', detail: 'La mitad es 9. El objetivo es mayor.', line: 4, values: [2, 4, 7, 9, 12, 18, 21] },
      { label: 'Reducir', detail: 'Descartamos la mitad izquierda.', line: 5, values: [2, 4, 7, 9, 12, 18, 21] },
      { label: 'Acierto', detail: 'Encontramos 18 en el nuevo rango.', line: 4, values: [2, 4, 7, 9, 12, 18, 21] },
    ],
  },
  {
    slug: 'bubble-sort', title: 'Bubble sort', module: 'Poner orden', duration: '13 min', difficulty: 'Inicial',
    theory: ['Bubble sort compara vecinos y empuja el mayor hacia el final en cada pasada. Es una excelente primera animación, aunque no suele ser la elección más rápida.', 'Con n elementos y muchas comparaciones, su coste es O(n²). Verlo en movimiento hace visible por qué una segunda dimensión de trabajo importa.'],
    code: `for (int fin = a.length - 1; fin > 0; fin--) {
  for (int i = 0; i < fin; i++) {
    if (a[i] > a[i + 1]) {
      int temp = a[i];
      a[i] = a[i + 1];
      a[i + 1] = temp;
    }
  }
}`,
    steps: [
      { label: 'Pasada 1', detail: 'Comparamos los dos primeros vecinos.', line: 2, values: [5, 3, 8, 4, 2] },
      { label: 'Intercambio', detail: '5 es mayor que 3: cambiamos sus lugares.', line: 4, values: [3, 5, 8, 4, 2] },
      { label: 'Burbuja', detail: 'El 8 viaja hacia el final de la pasada.', line: 2, values: [3, 5, 4, 2, 8] },
      { label: 'Listo', detail: 'Repetimos pasadas hasta que no queden vecinos fuera de orden.', line: 1, values: [2, 3, 4, 5, 8] },
    ],
  },
  {
    slug: 'merge-sort', title: 'Merge sort', module: 'Poner orden', duration: '16 min', difficulty: 'Intermedio',
    theory: ['Merge sort divide el arreglo hasta tener piezas pequeñas y luego las mezcla en orden. Divide el problema, resuelve las piezas y combina.', 'Su coste es O(n log n) incluso en el peor caso. Usa memoria adicional, pero ofrece un ritmo muy consistente.'],
    code: `static void ordenar(int[] a, int inicio, int fin) {
  if (inicio >= fin) return;
  int medio = (inicio + fin) / 2;
  ordenar(a, inicio, medio);
  ordenar(a, medio + 1, fin);
  mezclar(a, inicio, medio, fin);
}`,
    steps: [
      { label: 'Dividir', detail: 'Cortamos el arreglo por la mitad.', line: 3, values: [8, 3, 6, 2, 7, 4] },
      { label: 'Resolver', detail: 'Cada mitad se ordena de forma independiente.', line: 4, values: [3, 8, 2, 6, 4, 7] },
      { label: 'Mezclar', detail: 'Tomamos el menor frente disponible de cada mitad.', line: 6, values: [2, 3, 4, 6, 7, 8] },
    ],
  },
  {
    slug: 'recursion', title: 'Recursión sin misterio', module: 'Estructuras que recuerdan', duration: '11 min', difficulty: 'Intermedio',
    theory: ['Una función recursiva se llama a sí misma con un problema más pequeño. Necesita un caso base para detenerse.', 'Piensa en dos piezas: bajar hacia el caso base y luego volver deshaciendo la pila de llamadas.'],
    code: `static int factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
    steps: [
      { label: 'Llamada', detail: 'factorial(4) todavía no conoce su respuesta.', line: 3, values: [4] },
      { label: 'Bajar', detail: 'Pide factorial(3), luego factorial(2).', line: 3, values: [4, 3, 2] },
      { label: 'Base', detail: 'factorial(1) devuelve 1.', line: 2, values: [4, 3, 2, 1] },
      { label: 'Volver', detail: 'Las llamadas pendientes se resuelven: 2 × 1, 3 × 2, 4 × 6.', line: 3, values: [24] },
    ],
  },
  {
    slug: 'pilas-colas', title: 'Pilas y colas', module: 'Estructuras que recuerdan', duration: '12 min', difficulty: 'Inicial',
    theory: ['Una pila trabaja con LIFO: el último en entrar es el primero en salir. Es la estructura detrás del historial y las llamadas de funciones.', 'Una cola usa FIFO: el primero en entrar es el primero en salir. Es natural para turnos, tareas y recorridos por niveles.'],
    code: `Deque<String> pila = new ArrayDeque<>();
pila.push("abrir");
pila.push("editar");
String ultimo = pila.pop(); // editar

Queue<String> cola = new ArrayDeque<>();
cola.add("Ana");
cola.add("Leo");
String turno = cola.remove(); // Ana`,
    steps: [
      { label: 'Apilar', detail: '“abrir” queda debajo de “editar”.', line: 3, values: [1, 2] },
      { label: 'Desapilar', detail: 'Sale primero el elemento de arriba.', line: 4, values: [1] },
      { label: 'Encolar', detail: 'Ana espera antes que Leo.', line: 7, values: [1, 2] },
      { label: 'Atender', detail: 'La cola respeta el orden de llegada.', line: 8, values: [2] },
    ],
  },
  {
    slug: 'arboles-recorridos', title: 'Árboles: BFS y DFS', module: 'Estructuras que recuerdan', duration: '18 min', difficulty: 'Desafío',
    theory: ['Un árbol organiza datos como nodos conectados. DFS profundiza antes de volver; BFS visita por niveles usando una cola.', 'DFS encaja con recursión y caminos. BFS es ideal para encontrar la distancia mínima en grafos sin pesos.'],
    code: `void bfs(Nodo raiz) {
  Queue<Nodo> pendientes = new ArrayDeque<>();
  pendientes.add(raiz);
  while (!pendientes.isEmpty()) {
    Nodo actual = pendientes.remove();
    visitar(actual);
    pendientes.addAll(actual.hijos);
  }
}`,
    steps: [
      { label: 'Raíz', detail: 'Comenzamos en el nodo A.', line: 3, values: [1] },
      { label: 'Nivel 1', detail: 'La cola recibe B y C.', line: 7, values: [2, 3] },
      { label: 'Visitar', detail: 'Sacamos B antes de entrar al siguiente nivel.', line: 5, values: [2] },
      { label: 'Recorrido', detail: 'Orden BFS: A → B → C → D.', line: 6, values: [1, 2, 3, 4] },
    ],
  },
];

export const challenges: Challenge[] = [
  {
    id: 'linear-search', title: 'Completa la búsqueda lineal', topic: 'Búsqueda', difficulty: 'Inicial',
    prompt: 'Haz que buscar devuelva el índice del objetivo y -1 cuando no exista. Completa la condición del bucle.',
    starterCode: `static int buscar(int[] a, int objetivo) {
  for (int i = 0; i < a.length; i++) {
    if (____________________) {
      return i;
    }
  }
  return -1;
}`,
    answer: 'a[i] == objetivo', hint: 'Compara el elemento en la posición i con el objetivo.',
  },
  {
    id: 'sort-array', title: 'Ordena el arreglo', topic: 'Ordenamiento', difficulty: 'Inicial',
    prompt: 'Escribe la línea que intercambia a[i] con a[i + 1] cuando están en el orden equivocado.',
    starterCode: `if (a[i] > a[i + 1]) {
  int temp = a[i];
  a[i] = __________;
  a[i + 1] = temp;
}`,
    answer: 'a[i + 1]', hint: 'Guarda primero el vecino de la derecha antes de sobreescribirlo.',
  },
  {
    id: 'binary-range', title: 'Recorta el rango', topic: 'Búsqueda', difficulty: 'Intermedio',
    prompt: 'Si a[medio] es menor que objetivo, ¿qué límite debes mover para descartar la mitad izquierda?',
    starterCode: `if (a[medio] < objetivo) {
  ______________________;
}`,
    answer: 'izquierda = medio + 1', hint: 'El nuevo rango empieza justo después de medio.',
  },
  {
    id: 'tree-order', title: 'Elige el recorrido', topic: 'Estructuras', difficulty: 'Desafío',
    prompt: 'Para visitar un árbol por niveles y encontrar el camino más corto sin pesos, elige la estructura correcta.',
    starterCode: `// estructura para BFS:
________________________ pendientes = new ArrayDeque<>();`,
    answer: 'Queue<Nodo>', hint: 'FIFO: quien llega primero se atiende primero.',
  },
];

export function getLesson(slug: string | undefined) {
  return lessons.find((lesson) => lesson.slug === slug) ?? lessons[0];
}
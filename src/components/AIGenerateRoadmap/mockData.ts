import type { AIGeneratedRoadmapResponse } from '../../types/dto/ai.dto';

// Mock data for testing AI Generated Roadmap
export const MOCK_AI_ROADMAP: AIGeneratedRoadmapResponse = {
  name: 'Lộ trình học Java Backend Developer',
  description: 'Lộ trình học Java từ cơ bản đến làm việc thực tế',
  nodes: [
    {
      nodeId: 'node_1',
      label: 'Bắt đầu với Java',
      content:
        'Tìm hiểu về lịch sử, đặc điểm và ứng dụng của Java. Cài đặt JDK và thiết lập môi trường phát triển (IDE).',
      nodeType: 'TOPIC_NODE',
      resources: [
        {
          title: 'Oracle Java Documentation',
          url: 'https://www.oracle.com/java/technologies/javase-downloads.html',
        },
      ],
      position: { x: 100, y: 100 },
    },
    {
      nodeId: 'node_2',
      label: 'Cú pháp cơ bản',
      content:
        'Học về kiểu dữ liệu, biến, toán tử, câu lệnh điều kiện (if, else), vòng lặp (for, while). Thực hành viết các chương trình đơn giản.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 400, y: 100 },
    },
    {
      nodeId: 'node_3',
      label: 'Lập trình hướng đối tượng (OOP)',
      content:
        'Nắm vững các khái niệm: lớp, đối tượng, kế thừa, đa hình, đóng gói, trừu tượng. Áp dụng OOP vào giải quyết bài toán.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 700, y: 100 },
    },
    {
      nodeId: 'node_4',
      label: 'Mảng và Chuỗi',
      content:
        'Tìm hiểu về cách sử dụng mảng một chiều, mảng đa chiều và các thao tác với chuỗi trong Java.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 700, y: 250 },
    },
    {
      nodeId: 'node_5',
      label: 'Collection Framework',
      content:
        'Học về các interface và class trong Collection Framework (List, Set, Map). Hiểu sự khác biệt và cách sử dụng chúng.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 400, y: 250 },
    },
    {
      nodeId: 'node_6',
      label: 'Xử lý ngoại lệ',
      content:
        'Tìm hiểu về cách xử lý lỗi và ngoại lệ trong Java bằng try-catch-finally. Tự tạo các exception tùy chỉnh.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 100, y: 250 },
    },
    {
      nodeId: 'node_7',
      label: 'Đọc/Ghi File',
      content:
        'Học cách đọc và ghi dữ liệu từ/vào file sử dụng các lớp trong java.io package.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 100, y: 400 },
    },
    {
      nodeId: 'node_8',
      label: 'Đa luồng (Multithreading)',
      content:
        'Tìm hiểu về khái niệm đa luồng, cách tạo và quản lý luồng trong Java. Giải quyết các vấn đề đồng bộ hóa.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 400, y: 400 },
    },
    {
      nodeId: 'node_9',
      label: 'JDBC',
      content:
        'Học cách kết nối và tương tác với cơ sở dữ liệu (MySQL, PostgreSQL) sử dụng JDBC API.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 700, y: 400 },
    },
    {
      nodeId: 'node_10',
      label: 'Servlet và JSP',
      content:
        'Tìm hiểu về Servlet và JSP để xây dựng ứng dụng web động. Nắm vững các khái niệm như request, response, session.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 700, y: 550 },
    },
    {
      nodeId: 'node_11',
      label: 'Framework Spring Boot',
      content:
        'Học về Spring Boot để xây dựng ứng dụng Java một cách nhanh chóng và dễ dàng. Tìm hiểu các khái niệm như Dependency Injection, Auto Configuration.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 400, y: 550 },
    },
    {
      nodeId: 'node_12',
      label: 'Spring Data JPA',
      content:
        'Sử dụng Spring Data JPA để đơn giản hóa việc truy cập và thao tác dữ liệu với cơ sở dữ liệu.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 100, y: 550 },
    },
    {
      nodeId: 'node_13',
      label: 'RESTful API',
      content:
        'Xây dựng các RESTful API sử dụng Spring Boot. Tìm hiểu về các HTTP method (GET, POST, PUT, DELETE).',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 100, y: 700 },
    },
    {
      nodeId: 'node_14',
      label: 'Testing',
      content:
        'Viết unit test và integration test cho ứng dụng Java sử dụng JUnit và Mockito.',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 400, y: 700 },
    },
    {
      nodeId: 'node_15',
      label: 'Triển khai ứng dụng',
      content:
        'Tìm hiểu về cách đóng gói và triển khai ứng dụng Java lên server (Tomcat, Jetty) hoặc cloud (AWS, Azure).',
      nodeType: 'TOPIC_NODE',
      resources: [],
      position: { x: 700, y: 700 },
    },
  ],
  edges: [
    { edgeId: 'edge_1', source: 'node_1', target: 'node_2' },
    { edgeId: 'edge_2', source: 'node_2', target: 'node_3' },
    { edgeId: 'edge_3', source: 'node_3', target: 'node_4' },
    { edgeId: 'edge_4', source: 'node_4', target: 'node_5' },
    { edgeId: 'edge_5', source: 'node_5', target: 'node_6' },
    { edgeId: 'edge_6', source: 'node_6', target: 'node_7' },
    { edgeId: 'edge_7', source: 'node_7', target: 'node_8' },
    { edgeId: 'edge_8', source: 'node_8', target: 'node_9' },
    { edgeId: 'edge_9', source: 'node_9', target: 'node_10' },
    { edgeId: 'edge_10', source: 'node_10', target: 'node_11' },
    { edgeId: 'edge_11', source: 'node_11', target: 'node_12' },
    { edgeId: 'edge_12', source: 'node_12', target: 'node_13' },
    { edgeId: 'edge_13', source: 'node_13', target: 'node_14' },
    { edgeId: 'edge_14', source: 'node_14', target: 'node_15' },
  ],
};

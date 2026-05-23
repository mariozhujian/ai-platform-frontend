create table tenant (
  id bigint primary key,
  name varchar(128) not null,
  status varchar(32) not null,
  created_at timestamp not null
);

create table department (
  id bigint primary key,
  tenant_id bigint not null,
  name varchar(128) not null,
  parent_id bigint,
  created_at timestamp not null
);

create table user_account (
  id bigint primary key,
  tenant_id bigint not null,
  department_id bigint,
  username varchar(80) not null,
  display_name varchar(80) not null,
  email varchar(160),
  status varchar(32) not null,
  created_at timestamp not null
);

create table role (
  id bigint primary key,
  tenant_id bigint not null,
  code varchar(80) not null,
  name varchar(80) not null
);

create table permission (
  id bigint primary key,
  code varchar(120) not null,
  name varchar(120) not null,
  resource varchar(80) not null,
  action varchar(80) not null
);

create table model_provider (
  id bigint primary key,
  tenant_id bigint not null,
  name varchar(80) not null,
  base_url varchar(255),
  encrypted_api_key text,
  status varchar(32) not null,
  created_at timestamp not null
);

create table model_config (
  id bigint primary key,
  provider_id bigint not null,
  model_name varchar(120) not null,
  model_type varchar(40) not null,
  capability_tags varchar(512),
  temperature decimal(4, 3),
  max_tokens int,
  top_p decimal(4, 3),
  timeout_seconds int,
  price_input_per_1k decimal(12, 6),
  price_output_per_1k decimal(12, 6),
  route_policy varchar(64),
  enabled boolean not null default true
);

create table knowledge_base (
  id bigint primary key,
  tenant_id bigint not null,
  department_id bigint,
  name varchar(160) not null,
  description varchar(512),
  vector_engine varchar(64) not null,
  similarity_threshold decimal(5, 4) not null,
  top_k int not null,
  status varchar(32) not null,
  created_at timestamp not null
);

create table knowledge_document (
  id bigint primary key,
  knowledge_base_id bigint not null,
  file_name varchar(255) not null,
  file_type varchar(32) not null,
  file_url varchar(512) not null,
  parse_status varchar(32) not null,
  chunk_count int not null default 0,
  created_at timestamp not null
);

create table document_chunk (
  id bigint primary key,
  document_id bigint not null,
  knowledge_base_id bigint not null,
  chunk_index int not null,
  content text not null,
  token_count int,
  embedding_id varchar(160),
  metadata json,
  created_at timestamp not null
);

create table prompt_template (
  id bigint primary key,
  tenant_id bigint not null,
  name varchar(160) not null,
  category varchar(80),
  current_version_id bigint,
  visibility varchar(32) not null,
  created_at timestamp not null
);

create table prompt_version (
  id bigint primary key,
  template_id bigint not null,
  version varchar(40) not null,
  content text not null,
  variables json,
  score decimal(6, 2),
  status varchar(32) not null,
  created_at timestamp not null
);

create table ai_application (
  id bigint primary key,
  tenant_id bigint not null,
  department_id bigint,
  name varchar(160) not null,
  app_type varchar(64) not null,
  model_config_id bigint,
  knowledge_base_id bigint,
  prompt_template_id bigint,
  welcome_message varchar(512),
  context_rounds int not null default 5,
  show_citation boolean not null default true,
  allow_web_search boolean not null default false,
  allow_tool_call boolean not null default false,
  status varchar(32) not null,
  created_at timestamp not null
);

create table agent (
  id bigint primary key,
  tenant_id bigint not null,
  name varchar(160) not null,
  role_description varchar(512),
  system_prompt text,
  model_config_id bigint,
  knowledge_base_id bigint,
  status varchar(32) not null,
  created_at timestamp not null
);

create table agent_tool (
  id bigint primary key,
  agent_id bigint not null,
  tool_code varchar(120) not null,
  tool_name varchar(120) not null,
  config json,
  enabled boolean not null default true
);

create table workflow (
  id bigint primary key,
  tenant_id bigint not null,
  name varchar(160) not null,
  version varchar(40) not null,
  status varchar(32) not null,
  created_at timestamp not null
);

create table workflow_node (
  id bigint primary key,
  workflow_id bigint not null,
  node_key varchar(80) not null,
  node_type varchar(64) not null,
  node_config json,
  position_x int,
  position_y int
);

create table chat_session (
  id bigint primary key,
  tenant_id bigint not null,
  application_id bigint,
  user_id bigint not null,
  title varchar(160),
  created_at timestamp not null
);

create table chat_message (
  id bigint primary key,
  session_id bigint not null,
  role varchar(32) not null,
  content text not null,
  citations json,
  feedback varchar(32),
  created_at timestamp not null
);

create table api_call_log (
  id bigint primary key,
  tenant_id bigint not null,
  application_id bigint,
  user_id bigint,
  request_id varchar(80) not null,
  model_name varchar(120),
  prompt_version_id bigint,
  latency_ms int,
  status varchar(32) not null,
  error_message text,
  rag_context json,
  tool_trace json,
  created_at timestamp not null
);

create table token_usage (
  id bigint primary key,
  tenant_id bigint not null,
  application_id bigint,
  user_id bigint,
  model_name varchar(120) not null,
  input_tokens int not null,
  output_tokens int not null,
  total_cost decimal(12, 4) not null,
  usage_date date not null
);

create table evaluation_dataset (
  id bigint primary key,
  tenant_id bigint not null,
  name varchar(160) not null,
  description varchar(512),
  item_count int not null default 0,
  created_at timestamp not null
);

create table evaluation_record (
  id bigint primary key,
  dataset_id bigint not null,
  application_id bigint not null,
  accuracy decimal(6, 2),
  hit_rate decimal(6, 2),
  hallucination_rate decimal(6, 2),
  rejection_rate decimal(6, 2),
  avg_latency_ms int,
  avg_tokens int,
  avg_cost decimal(12, 4),
  report_url varchar(512),
  created_at timestamp not null
);

create table audit_log (
  id bigint primary key,
  tenant_id bigint not null,
  user_id bigint,
  action varchar(120) not null,
  resource_type varchar(80) not null,
  resource_id varchar(80),
  detail json,
  ip_address varchar(64),
  created_at timestamp not null
);

--
-- PostgreSQL database dump
--

\restrict xsvPMkUBgVKCtyfyh0yadHAg19fwaRv2rvWYYETpFbzTXQlkzflW5QOL57nE37F

-- Dumped from database version 17.12
-- Dumped by pg_dump version 17.12

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: tenants; Type: TABLE DATA; Schema: _realtime; Owner: supabase_admin
--

COPY _realtime.tenants (id, name, external_id, jwt_secret, max_concurrent_users, inserted_at, updated_at, max_events_per_second, postgres_cdc_default, max_bytes_per_second, max_channels_per_client, max_joins_per_second, suspend, jwt_jwks, notify_private_alpha, private_only, migrations_ran, broadcast_adapter, max_presence_events_per_second, max_payload_size_in_kb, max_client_presence_events_per_window, client_presence_window_ms, presence_enabled, feature_flags, gcm_migrated_at) FROM stdin;
b8400de9-42b9-48be-9608-a14a1e650187	realtime-dev	realtime-dev	iNjicxc4+llvc9wovDvqymwfnj9teWMlyOIbJ8Fh6j2WNU8CIJ2ZgjR6MUIKqSmeDmvpsKLsZ9jgXJmQPpwL8w==	200	2026-12-06 17:53:08	2026-12-06 17:53:08	100	postgres_cdc_rls	100000	100	100	f	{"keys": [{"x": "M5Sjqn5zwC9Kl1zVfUUGvv9boQjCGd45G8sdopBExB4", "y": "P6IXMvA2WYXSHSOMTBH2jsw_9rrzGy89FjPf6oOsIxQ", "alg": "ES256", "crv": "P-256", "ext": true, "kid": "b81269f1-21d8-4f2e-b719-c2240a840d90", "kty": "EC", "use": "sig", "key_ops": ["verify"]}, {"k": "c3VwZXItc2VjcmV0LWp3dC10b2tlbi13aXRoLWF0LWxlYXN0LTMyLWNoYXJhY3RlcnMtbG9uZw", "kty": "oct"}]}	f	f	98	gen_rpc	1000	3000	\N	\N	f	{}	\N
\.


--
-- Data for Name: extensions; Type: TABLE DATA; Schema: _realtime; Owner: supabase_admin
--

COPY _realtime.extensions (id, type, settings, tenant_external_id, inserted_at, updated_at) FROM stdin;
bb6cb1b3-590e-4356-b09f-e8221ea16557	postgres_cdc_rls	{"region": "us-east-1", "db_host": "tKHgSu987ncNavRjs1/lnvJWhv9hPMGt6QyNPShLtlI=", "db_name": "sWBpZNdjggEPTQVlI52Zfw==", "db_port": "+enMDFi1J/3IrrquHHwUmA==", "db_user": "uxbEq/zz8DXVD53TOI1zmw==", "slot_name": "supabase_realtime_replication_slot", "db_password": "sWBpZNdjggEPTQVlI52Zfw==", "publication": "supabase_realtime", "ssl_enforced": false, "poll_interval_ms": 100, "poll_max_changes": 100, "poll_max_record_bytes": 1048576}	realtime-dev	2026-12-06 17:53:08	2026-12-06 17:53:08
\.


--
-- Data for Name: feature_flags; Type: TABLE DATA; Schema: _realtime; Owner: supabase_admin
--

COPY _realtime.feature_flags (id, name, enabled, inserted_at, updated_at, rollout_percentage, bucket_key) FROM stdin;
65a33d5e-bc16-4f91-bb89-3d04d729bff3	gcm_encryption_backfill	t	2026-12-06 17:52:57	2026-12-06 17:53:08	100	\N
1084929c-d91b-495b-aa73-ac62fe5a501b	broadcast_persistence	t	2026-12-06 17:52:57	2026-12-06 17:53:08	100	\N
\.


--
-- Data for Name: schema_migrations; Type: TABLE DATA; Schema: _realtime; Owner: supabase_admin
--

COPY _realtime.schema_migrations (version, inserted_at) FROM stdin;
20210706140551	2026-12-06 17:52:56
20220329161857	2026-12-06 17:52:56
20220410212326	2026-12-06 17:52:56
20220506102948	2026-12-06 17:52:56
20220527210857	2026-12-06 17:52:56
20220815211129	2026-12-06 17:52:56
20220815215024	2026-12-06 17:52:56
20220818141501	2026-12-06 17:52:56
20221018173709	2026-12-06 17:52:56
20221102172703	2026-12-06 17:52:56
20221223010058	2026-12-06 17:52:56
20230110180046	2026-12-06 17:52:56
20230810220907	2026-12-06 17:52:56
20230810220924	2026-12-06 17:52:56
20231024094642	2026-12-06 17:52:56
20240306114423	2026-12-06 17:52:56
20240418082835	2026-12-06 17:52:56
20240625211759	2026-12-06 17:52:56
20240704172020	2026-12-06 17:52:56
20240902173232	2026-12-06 17:52:56
20241106103258	2026-12-06 17:52:56
20250424203323	2026-12-06 17:52:56
20250613072131	2026-12-06 17:52:56
20250711044927	2026-12-06 17:52:56
20250811121559	2026-12-06 17:52:56
20250926223044	2026-12-06 17:52:56
20251204170944	2026-12-06 17:52:56
20251218000543	2026-12-06 17:52:56
20260209232800	2026-12-06 17:52:56
20260304000000	2026-12-06 17:52:56
20260422000000	2026-12-06 17:52:56
20260709151810	2026-12-06 17:52:56
20260805000000	2026-12-06 17:52:56
\.


--
-- Data for Name: audit_log_entries; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.audit_log_entries (instance_id, id, payload, created_at, ip_address) FROM stdin;
\.


--
-- Data for Name: custom_oauth_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.custom_oauth_providers (id, provider_type, identifier, name, client_id, client_secret, acceptable_client_ids, scopes, pkce_enabled, attribute_mapping, authorization_params, enabled, email_optional, issuer, discovery_url, skip_nonce_check, cached_discovery, discovery_cached_at, authorization_url, token_url, userinfo_url, jwks_uri, created_at, updated_at, custom_claims_allowlist, client_auth_method, client_assertion_audience) FROM stdin;
\.


--
-- Data for Name: flow_state; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.flow_state (id, user_id, auth_code, code_challenge_method, code_challenge, provider_type, provider_access_token, provider_refresh_token, created_at, updated_at, authentication_method, auth_code_issued_at, invite_token, referrer, oauth_client_state_id, linking_target_id, email_optional) FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, invited_at, confirmation_token, confirmation_sent_at, recovery_token, recovery_sent_at, email_change_token_new, email_change, email_change_sent_at, last_sign_in_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, created_at, updated_at, phone, phone_confirmed_at, phone_change, phone_change_token, phone_change_sent_at, email_change_token_current, email_change_confirm_status, banned_until, reauthentication_token, reauthentication_sent_at, is_sso_user, deleted_at, is_anonymous) FROM stdin;
00000000-0000-0000-0000-000000000000	aaaaaaaa-0000-4000-8000-000000000001		authenticated	admin@goleghashang.ir	$2a$10$KVtG.JTALYCYDRnEWkMhc.sj8y/qOzD.OuoPtrs14wd.QMeNEmjnu	2026-12-06 17:53:02.027632+00	\N		\N		\N			\N	\N	{"provider": "email", "providers": ["email"]}	{"full_name": "مدیر گل قشنگ"}	\N	2026-12-06 17:53:02.027632+00	2026-12-06 17:53:02.027632+00		\N			\N		0	\N		\N	f	\N	f
\.


--
-- Data for Name: identities; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at, id) FROM stdin;
aaaaaaaa-0000-4000-8000-000000000001	aaaaaaaa-0000-4000-8000-000000000001	{"sub": "aaaaaaaa-0000-4000-8000-000000000001", "email": "admin@goleghashang.ir"}	email	2026-12-06 17:53:02.027632+00	2026-12-06 17:53:02.027632+00	2026-12-06 17:53:02.027632+00	aaaaaaaa-0000-4000-8000-000000000002
\.


--
-- Data for Name: instances; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.instances (id, uuid, raw_base_config, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: oauth_clients; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.oauth_clients (id, client_secret_hash, registration_type, redirect_uris, grant_types, client_name, client_uri, logo_uri, created_at, updated_at, deleted_at, client_type, token_endpoint_auth_method) FROM stdin;
\.


--
-- Data for Name: sessions; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.sessions (id, user_id, created_at, updated_at, factor_id, aal, not_after, refreshed_at, user_agent, ip, tag, oauth_client_id, refresh_token_hmac_key, refresh_token_counter, scopes) FROM stdin;
\.


--
-- Data for Name: mfa_amr_claims; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.mfa_amr_claims (session_id, created_at, updated_at, authentication_method, id) FROM stdin;
\.


--
-- Data for Name: mfa_factors; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.mfa_factors (id, user_id, friendly_name, factor_type, status, created_at, updated_at, secret, phone, last_challenged_at, web_authn_credential, web_authn_aaguid, last_webauthn_challenge_data) FROM stdin;
\.


--
-- Data for Name: mfa_challenges; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.mfa_challenges (id, factor_id, created_at, verified_at, ip_address, otp_code, web_authn_session_data) FROM stdin;
\.


--
-- Data for Name: mfa_recovery_code_sets; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.mfa_recovery_code_sets (id, user_id, mfa_factor_id, failed_verification_count, verification_locked_until, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: mfa_recovery_codes; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.mfa_recovery_codes (id, mfa_recovery_code_set_id, code_hash, consumed_at, created_at) FROM stdin;
\.


--
-- Data for Name: oauth_authorizations; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.oauth_authorizations (id, authorization_id, client_id, user_id, redirect_uri, scope, state, resource, code_challenge, code_challenge_method, response_type, status, authorization_code, created_at, expires_at, approved_at, nonce) FROM stdin;
\.


--
-- Data for Name: oauth_client_states; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.oauth_client_states (id, provider_type, code_verifier, created_at) FROM stdin;
\.


--
-- Data for Name: oauth_consents; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.oauth_consents (id, user_id, client_id, scopes, granted_at, revoked_at) FROM stdin;
\.


--
-- Data for Name: one_time_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.one_time_tokens (id, user_id, token_type, token_hash, relates_to, created_at, updated_at, expires_at, link_token_hash) FROM stdin;
\.


--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.refresh_tokens (instance_id, id, token, user_id, revoked, created_at, updated_at, parent, session_id) FROM stdin;
\.


--
-- Data for Name: sso_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.sso_providers (id, resource_id, created_at, updated_at, disabled) FROM stdin;
\.


--
-- Data for Name: saml_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.saml_providers (id, sso_provider_id, entity_id, metadata_xml, metadata_url, attribute_mapping, created_at, updated_at, name_id_format, dedicated_scope) FROM stdin;
\.


--
-- Data for Name: saml_relay_states; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.saml_relay_states (id, sso_provider_id, request_id, for_email, redirect_to, created_at, updated_at, flow_state_id) FROM stdin;
\.


--
-- Data for Name: schema_migrations; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.schema_migrations (version) FROM stdin;
20171026211738
20171026211808
20171026211834
20180103212743
20180108183307
20180119214651
20180125194653
00
20210710035447
20210722035447
20210730183235
20210909172000
20210927181326
20211122151130
20211124214934
20211202183645
20220114185221
20220114185340
20220224000811
20220323170000
20220429102000
20220531120530
20220614074223
20220811173540
20221003041349
20221003041400
20221011041400
20221020193600
20221021073300
20221021082433
20221027105023
20221114143122
20221114143410
20221125140132
20221208132122
20221215195500
20221215195800
20221215195900
20230116124310
20230116124412
20230131181311
20230322519590
20230402418590
20230411005111
20230508135423
20230523124323
20230818113222
20230914180801
20231027141322
20231114161723
20231117164230
20240115144230
20240214120130
20240306115329
20240314092811
20240427152123
20240612123726
20240729123726
20240802193726
20240806073726
20241009103726
20250717082212
20250731150234
20250804100000
20250901200500
20250903112500
20250904133000
20250925093508
20251007112900
20251104100000
20251111201300
20251201000000
20260115000000
20260121000000
20260219120000
20260302000000
20260625000000
20260821000000
20260821010000
20260824000000
20260824000001
20260831180000
20260911120000
20261030120000
20261116120000
\.


--
-- Data for Name: scim_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.scim_tokens (id, sso_provider_id, token_hash, prefix, created_at, expires_at, revoked_at, last_used_at) FROM stdin;
\.


--
-- Data for Name: scim_users; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.scim_users (id, sso_provider_id, user_id, resource, created_at, updated_at, deleted_at) FROM stdin;
\.


--
-- Data for Name: sso_domains; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.sso_domains (id, sso_provider_id, domain, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: webauthn_challenges; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.webauthn_challenges (id, user_id, challenge_type, session_data, created_at, expires_at) FROM stdin;
\.


--
-- Data for Name: webauthn_credentials; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

COPY auth.webauthn_credentials (id, user_id, credential_id, public_key, attestation_type, aaguid, sign_count, transports, backup_eligible, backed_up, friendly_name, created_at, updated_at, last_used_at) FROM stdin;
\.


--
-- Data for Name: blog_posts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.blog_posts (id, title, slug, excerpt, content, image_path, category, is_published, created_at) FROM stdin;
90000000-0000-4000-8000-000000000001	راهنمای نگهداری گل رز؛ ۷ راز ماندگاری بیشتر	rahnamaye-negahdari-gol-roz	با این نکات ساده، طراوت دسته‌گل رزتان را تا دو برابر بیشتر نگه دارید.	هر دسته‌گل رزی که از ما می‌گیرید، روز اول در اوج زیبایی است؛ اما با چند کار ساده می‌توانید این زیبایی را مدت بیشتری مهمان خانه‌تان نگه دارید.\\n\\n۱. ساقه‌ها را با چاقوی تیز به‌صورت مورب ببرید و هر دو روز یک‌بار تکرار کنید.\\n۲. آب گلدان را روزانه عوض کنید و گلدان را قبل از هر بار پر کردن بشویید.\\n۳. برگ‌های زیر خط آب را جدا کنید تا آب زود کثیف نشود.\\n۴. دسته‌گل را دور از نور مستقیم آفتاب، میوه‌ها و وسایل گرمایشی بگذارید.\\n۵. از محلول نگهدارنده همراه سفارش استفاده کنید؛ یک قاشق در هر بار تعویض آب کافی است.\\n۶. گل‌های پژمرده را جدا کنید تا به بقیه آسیب نزنند.\\n۷. شب‌ها اگر ممکن است، دسته‌گل را به جای خنک‌تر منتقل کنید.\\n\\nبا همین چند قدم، گل‌های شما تا یک هفته یا بیشتر تازه می‌مانند و هر روز دلیلی برای لبخند می‌سازند.	/images/products/roses-pink-01.jpg	care	t	2026-11-16 17:53:02.027632+00
90000000-0000-4000-8000-000000000002	چطور دسته‌گل مناسب هر مناسبت را انتخاب کنیم؟	entekhab-dasteh-gol-monasebat	راهنمای انتخاب گل بر اساس مناسبت؛ از تولد تا تسلیت.	هر گل پیامی دارد و هر مناسبت، حال‌وهوایی. انتخاب درست، پیام شما را کامل‌تر می‌رساند.\\n\\nبرای تولد، گل‌های شاد و پرانرژی مثل ژربرا، میخک و رزهای رنگی انتخاب کنید. برای سالگرد و روز عشق، رز قرمز همیشه پاسخ درست است. برای روز مادر، رنگ‌های ملایم صورتی و کرم محبوب‌ترند و برای تسلیت، گل‌های سفید مثل ارکیده و لیلیوم احترام و آرامش را منتقل می‌کنند.\\n\\nاگر هنوز مطمئن نیستید، تیم گل قشنگ همیشه برای مشاوره رایگان کنار شماست؛ کافی است پیام بدهید تا با توجه به سلیقه و بودجه‌تان بهترین انتخاب را پیشنهاد دهیم.	/images/products/peony-table-01.jpg	occasions	t	2026-11-24 17:53:02.027632+00
90000000-0000-4000-8000-000000000003	زبان گل‌ها؛ هر گل چه پیامی دارد؟	zaban-golha	در دنیای گل‌ها هر شاخه قصه‌ای دارد؛ با معانی گل‌های محبوب آشنا شوید.	از قرن‌ها پیش، آدم‌ها با گل حرف زده‌اند؛ بدون آنکه کلمه‌ای بگویند.\\n\\nرز قرمز یعنی «دوستت دارم»، رز سفید یعنی پاکی و احترام، و رز صورتی یعنی لطافت و قدردانی. لاله نماد شروع تازه است، پئونی خوش‌بختی و کامیابی می‌آورد، و ارکیده شکوه و ظرافت را فریاد می‌زند. هورتانسیا یعنی دل‌سپردگی و یاس بنفش یعنی نخستین احساس عشق.\\n\\nدفعه بعد که می‌خواهید گلی هدیه بدهید، به زبانش هم فکر کنید؛ شاید همان پیامی که در دل دارید، گلِ مخصوص خودش را دارد.	/images/products/lilacs-01.jpg	flowers	t	2026-11-30 17:53:02.027632+00
90000000-0000-4000-8000-000000000004	ایده‌هایی برای هدیه سالگرد ازدواج	ideh-hadiye-salgerd	از دسته‌گل کلاسیک تا باکس‌های خلاقانه؛ ۵ ایده برای جشن سالگرد.	سالگرد ازدواج، جشن عشقی است که هر روز بزرگ‌تر شده. هدیه‌ای که انتخاب می‌کنید باید هم‌قد همین احساس باشد.\\n\\n۱. دسته‌گل رز قرمز مخملی؛ انتخاب کلاسیک و همیشه درست.\\n۲. باکس گل رز با کارت دست‌ساز و یک متن کوتاه از ته دل.\\n۳. ارکیده گلدانی؛ هدیه‌ای که سال‌ها می‌ماند، مثل خود عشق.\\n۴. دسته‌گل پئونی سفید؛ برای سالگردهایی که می‌خواهید خاص‌تر باشند.\\n۵. سبد گل ترکیبی با شکلات؛ شیرینی جشن را دوچندان کنید.\\n\\nهر کدام را انتخاب کنید، یادتان باشد مهم‌ترین بخش هدیه، توجهی است که پشت آن است.	/images/products/dried-02.jpg	inspiration	t	2026-12-02 17:53:02.027632+00
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categories (id, title, slug, description, image_path, parent_id, "group", display_order, created_at) FROM stdin;
c1000000-0000-4000-8000-000000000001	دسته گل	dasteh-gol	دسته‌گل‌های هنری با گل‌های تازه روز	/images/products/dried-02.jpg	\N	flowers	1	2026-12-06 17:53:02.027632+00
c1000000-0000-4000-8000-000000000002	باکس گل	boks-gol	باکس‌های لاکچری و مدرن گل	/images/products/hero-roses-pink.jpg	\N	flowers	2	2026-12-06 17:53:02.027632+00
c1000000-0000-4000-8000-000000000003	گل رز	gol-roz	ملکه گل‌ها در رنگ‌ها و تنوع‌های بی‌پایان	/images/products/roses-red-03.jpg	\N	flowers	3	2026-12-06 17:53:02.027632+00
c1000000-0000-4000-8000-000000000004	گل لیلیوم	gol-lilium	لیلیوم‌های معطر و ماندگار	/images/products/hydrangea-03.jpg	\N	flowers	4	2026-12-06 17:53:02.027632+00
c1000000-0000-4000-8000-000000000005	گل ارکیده	gol-orkide	ارکیده؛ ظرافت و شکوه در یک شاخه	/images/products/orchid-white-01.jpg	\N	flowers	5	2026-12-06 17:53:02.027632+00
c1000000-0000-4000-8000-000000000006	گل طبیعی	gol-tabii	گل‌های طبیعی فصل، تازه از گلخانه	/images/products/hydrangea-01.jpg	\N	flowers	6	2026-12-06 17:53:02.027632+00
c1000000-0000-4000-8000-000000000007	گل خشک	gol-khoshk	ماندگار مثل خاطره‌ها	/images/products/lilacs-01.jpg	\N	flowers	7	2026-12-06 17:53:02.027632+00
c1000000-0000-4000-8000-000000000008	گیاهان آپارتمانی	giahan-apartemani	سبزی و طراوت برای خانه شما	/images/products/orchid-pot-01.jpg	\N	flowers	8	2026-12-06 17:53:02.027632+00
c2000000-0000-4000-8000-000000000001	تولد	tavallod	تولدش را گلباران کنید	/images/products/carnations-pink-01.jpg	\N	occasions	1	2026-12-06 17:53:02.027632+00
c2000000-0000-4000-8000-000000000002	سالگرد	salgerd	برای روزهایی که هرگز فراموش نمی‌شوند	/images/products/peony-01.jpg	\N	occasions	2	2026-12-06 17:53:02.027632+00
c2000000-0000-4000-8000-000000000003	عروسی	arusi	زیباترین گل‌ها برای زیباترین روز	/images/products/bridal-white-02.jpg	\N	occasions	3	2026-12-06 17:53:02.027632+00
c2000000-0000-4000-8000-000000000004	روز مادر	ruz-madar	قدردانی از مهربان‌ترین قلب دنیا	/images/products/pastel-vase-01.jpg	\N	occasions	4	2026-12-06 17:53:02.027632+00
c2000000-0000-4000-8000-000000000005	روز عشق	ruz-eshgh	عشق را با گل بگویید	/images/products/tulips-01.jpg	\N	occasions	5	2026-12-06 17:53:02.027632+00
c2000000-0000-4000-8000-000000000006	تبریک	tabrik	شادباش و مبارک‌باد، با شاخه‌ای گل	/images/products/tulips-01.jpg	\N	occasions	6	2026-12-06 17:53:02.027632+00
c2000000-0000-4000-8000-000000000007	تسلیت	tasliat	آرامش و همدلی، با گل‌های سفید	/images/products/orchid-white-01.jpg	\N	occasions	7	2026-12-06 17:53:02.027632+00
c3000000-0000-4000-8000-000000000001	باکس هدیه	boks-hadiye	هدیه‌هایی که دیده می‌شوند	/images/products/roses-red-03.jpg	\N	products	1	2026-12-06 17:53:02.027632+00
c3000000-0000-4000-8000-000000000002	سبد گل	sabad-gol	سبدهای پر از رنگ و شادی	/images/products/magenta-01.jpg	\N	products	2	2026-12-06 17:53:02.027632+00
c3000000-0000-4000-8000-000000000003	گل و شکلات	gol-va-shokolat	ترکیب دو چیز که هیچ‌کس رد نمی‌کند	/images/products/peony-01.jpg	\N	products	3	2026-12-06 17:53:02.027632+00
c3000000-0000-4000-8000-000000000004	گلدان و دکور	goldan-dekor	جزئیات کوچک، حس و حال بزرگ	/images/products/orchid-pot-01.jpg	\N	products	4	2026-12-06 17:53:02.027632+00
\.


--
-- Data for Name: contact_messages; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.contact_messages (id, name, phone, subject, message, is_read, created_at) FROM stdin;
\.


--
-- Data for Name: custom_arrangements; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.custom_arrangements (id, slug, title, kind, description, base_price, max_stems, image_path, display_order, is_active, created_at) FROM stdin;
a0000000-0000-4000-8000-000000000001	custom-bouquet	دسته‌گل دست‌ساز	bouquet	دسته‌گلی که با کاغذ کرافت و روبان ساتن بسته‌بندی می‌شود؛ سبک و خوش‌دست برای هدیه‌های روزمره.	350000	25	/images/products/roses-red-03.jpg	1	t	2026-12-06 17:53:02.002706+00
a0000000-0000-4000-8000-000000000002	custom-box	باکس گل لوکس	box	گل‌ها روی اسفنج مرطوب در باکس مخملی چیده می‌شوند؛ ماندگارتر و مناسب هدیه‌های رسمی.	480000	30	/images/products/hero-roses-pink.jpg	2	t	2026-12-06 17:53:02.002706+00
\.


--
-- Data for Name: custom_flowers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.custom_flowers (id, slug, title, description, price_per_stem, color_hex, image_path, max_stems, display_order, is_active, created_at) FROM stdin;
f0000000-0000-4000-8000-000000000001	rose-red	رز هلندی قرمز	رز مخملی و درشت، نماد عشق.	85000	#B3202F	/images/products/roses-red-03.jpg	20	1	t	2026-12-06 17:53:02.002706+00
f0000000-0000-4000-8000-000000000002	rose-pink	رز صورتی	رز پاستلی با عطر ملایم.	78000	#D895A7	/images/products/roses-pink-01.jpg	20	2	t	2026-12-06 17:53:02.002706+00
f0000000-0000-4000-8000-000000000003	tulip	لاله هلندی	لاله رنگارنگ، پیام‌آور بهار.	65000	#D96676	/images/products/tulips-01.jpg	15	3	t	2026-12-06 17:53:02.002706+00
f0000000-0000-4000-8000-000000000004	carnation	میخک صورتی	گلی پرگل و مقاوم برای حجم‌دهی.	42000	#E3A0AD	/images/products/carnations-pink-01.jpg	20	4	t	2026-12-06 17:53:02.002706+00
f0000000-0000-4000-8000-000000000005	hydrangea	هورتانسیا	گل‌های گرد و درشت با ابهت.	165000	#A9BCD3	/images/products/hydrangea-01.jpg	8	5	t	2026-12-06 17:53:02.002706+00
f0000000-0000-4000-8000-000000000006	peony	پئونی	گلبرگ‌های پُر و لطیف، عاشقانه‌ترین انتخاب.	190000	#E8B4C0	/images/products/peony-01.jpg	8	6	t	2026-12-06 17:53:02.002706+00
f0000000-0000-4000-8000-000000000007	orchid	ارکیده سفید	ظرافت و وقار برای هدیه‌های خاص.	210000	#F2ECE2	/images/products/orchid-white-01.jpg	6	7	t	2026-12-06 17:53:02.002706+00
f0000000-0000-4000-8000-000000000008	lilac	یاس بنفش	شاخه‌های معطر با رنگ بنفش.	55000	#9B7FB5	/images/products/lilacs-01.jpg	15	8	t	2026-12-06 17:53:02.002706+00
\.


--
-- Data for Name: customers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.customers (id, name, phone, email, created_at) FROM stdin;
aa000000-0000-4000-8000-000000000001	سارا محمدی	09121111111	sara@example.com	2026-10-27 17:53:02.027632+00
aa000000-0000-4000-8000-000000000002	امیر رضایی	09122222222	amir@example.com	2026-11-06 17:53:02.027632+00
aa000000-0000-4000-8000-000000000003	نگین کریمی	09123333333	negin@example.com	2026-11-21 17:53:02.027632+00
\.


--
-- Data for Name: newsletter_subscribers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.newsletter_subscribers (email, created_at) FROM stdin;
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.orders (id, customer_id, order_number, status, subtotal, delivery_fee, total, customer_name, customer_phone, delivery_date, delivery_time, recipient_name, recipient_phone, delivery_address, gift_message, notes, internal_notes, created_at) FROM stdin;
ab000000-0000-4000-8000-000000000001	aa000000-0000-4000-8000-000000000001	GQ-DEMO-001	delivered	4440000	0	4440000	سارا محمدی	09121111111	2026-11-24	۱۸ تا ۲۱	مادر بزرگوارم	09121111111	تهران، سعادت‌آباد، بلوار دریا، پلاک ۱۸	تولدت مبارک مامان جان؛ دوستت داریم.	\N	\N	2026-11-24 17:53:02.027632+00
ab000000-0000-4000-8000-000000000002	aa000000-0000-4000-8000-000000000002	GQ-DEMO-002	delivered	5380000	0	5380000	امیر رضایی	09122222222	2026-11-26	۱۲ تا ۱۵	\N	\N	تهران، نیاوران، خیابان مژده، پلاک ۴	برای سالگردمان.	\N	\N	2026-11-26 17:53:02.027632+00
ab000000-0000-4000-8000-000000000003	aa000000-0000-4000-8000-000000000003	GQ-DEMO-003	delivered	8420000	0	8420000	نگین کریمی	09123333333	2026-11-28	۹ تا ۱۲	خانم شایان	09124444444	تهران، زعفرانیه، خیابان مقدس اردبیلی، پلاک ۲۲	\N	\N	\N	2026-11-28 17:53:02.027632+00
ab000000-0000-4000-8000-000000000004	aa000000-0000-4000-8000-000000000001	GQ-DEMO-004	delivered	4000000	0	4000000	سارا محمدی	09121111111	2026-11-30	۱۵ تا ۱۸	\N	\N	تهران، سعادت‌آباد، بلوار دریا، پلاک ۱۸	\N	\N	\N	2026-11-30 17:53:02.027632+00
ab000000-0000-4000-8000-000000000005	aa000000-0000-4000-8000-000000000002	GQ-DEMO-005	delivered	2900000	120000	3020000	امیر رضایی	09122222222	2026-12-01	۱۸ تا ۲۱	خانم رضایی	09125555555	تهران، پاسداران، بوستان دوم، پلاک ۹	به عشق هر روزمان.	\N	\N	2026-12-01 17:53:02.027632+00
ab000000-0000-4000-8000-000000000006	aa000000-0000-4000-8000-000000000003	GQ-DEMO-006	shipped	980000	120000	1100000	نگین کریمی	09123333333	2026-12-07	۱۲ تا ۱۵	آقای کریمی	09126666666	تهران، الهیه، خیابان فرشته، پلاک ۷	تبریک می‌گم داداش!	\N	\N	2026-12-04 17:53:02.027632+00
ab000000-0000-4000-8000-000000000007	aa000000-0000-4000-8000-000000000001	GQ-DEMO-007	preparing	2450000	120000	2570000	سارا محمدی	09121111111	2026-12-08	۹ تا ۱۲	\N	\N	تهران، سعادت‌آباد، بلوار دریا، پلاک ۱۸	\N	\N	\N	2026-12-05 17:53:02.027632+00
ab000000-0000-4000-8000-000000000008	aa000000-0000-4000-8000-000000000002	GQ-DEMO-008	paid	2960000	120000	3080000	امیر رضایی	09122222222	2026-12-09	۱۵ تا ۱۸	خانم احمدی	09127777777	تهران، ولنجک، خیابان ثارالله، پلاک ۱۵	مبارک باشه!	\N	\N	2026-12-03 17:53:02.027632+00
ab000000-0000-4000-8000-000000000009	aa000000-0000-4000-8000-000000000003	GQ-DEMO-009	pending_payment	1250000	120000	1370000	نگین کریمی	09123333333	2026-12-10	۱۸ تا ۲۱	\N	\N	تهران، الهیه، خیابان فرشته، پلاک ۷	\N	\N	\N	2026-12-06 17:53:02.027632+00
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.products (id, title, slug, description, short_description, price, sale_price, stock_quantity, is_available, is_featured, is_published, best_seller_override, created_at, updated_at) FROM stdin;
d0000000-0000-4000-8000-000000000001	دسته گل رز قرمز مخملی	dasteh-gol-roz-ghermez-makhmal	رز قرمز، نماد بی‌رقیب عشق است و این دسته‌گل با گل‌های تازه و درشت هلندی، عشق را به زیباترین شکل ممکن فریاد می‌زند. هر شاخه رز پس از برداشت، در آب خنک و شرایط استاندارد نگهداری می‌شود تا طراوت خود را تا لحظه تحویل حفظ کند.\\n\\nدسته‌گل با کاغذ کرافت و روبان ساتن پیچیده و همراه با پاکت پیام اختصاصی تحویل می‌شود. در صورتی که سایز بزرگ‌تر را انتخاب کنید، تعداد شاخه‌ها افزایش یافته و با برگ‌های تزئینی و گل‌های پرکننده، جلوه‌ای باشکوه‌تر پیدا می‌کند.	دسته‌گل کلاسیک و رمانتیک با گل‌های رز هلندی تازه، مناسب سالگرد و روز عشق.	1850000	1480000	14	t	t	t	\N	2026-10-27 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000002	باکس گل رز کلاسیک	boks-gol-roz-klasik	باکس گل رز کلاسیک، ترکیبی از سنت و مدرنیته است. گل‌های رز تازه روی اسفنج مرطوب در جعبه‌ای سخت و شیک چیده می‌شوند تا هم زیبا باشند و هم ماندگار.\\n\\nاین باکس برای هدیه به عزیزان در مناسبت‌هایی مثل سالگرد ازدواج، تولد یا روز عشق انتخابی مطمئن و چشم‌گیر است.	باکس لاکچری رز با طراحی مدرن؛ هدیه‌ای که هیچ‌وقت از مد نمی‌افتد.	2300000	\N	8	t	t	t	\N	2026-11-11 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000003	دسته گل رز صورتی ابری	dasteh-gol-roz-sorati-abri	صورتی، رنگ لطافت و محبت است. این دسته‌گل با رزهای صورتی پاستلی و گل‌های سفید معطر، برای تبریک تولد، روز مادر و هر مناسبت شادی که می‌خواهید شیرینی‌اش را بیشتر کنید، ساخته شده است.\\n\\nرنگ‌بندی ملایم آن با هر دکوراسیونی هماهنگ می‌شود و حس آرامش و محبت را به خانه هدیه‌دهنده و گیرنده می‌آورد.	رزهای صورتی پاستلی با گل‌های سفید؛ نرم، لطیف و پر از احساس.	1450000	\N	10	t	f	t	\N	2026-12-03 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000004	دسته گل پاستلی در گلدان	dasteh-gol-pasteli-goldan	این دسته‌گل پاستلی در گلدانی سفید و ظریف چیده شده و آماده است تا گوشه‌ای از خانه را زیباتر کند. گل‌های صورتی، هلویی و کرم همراه با برگ‌های سبز، ترکیبی آرام و چشم‌نواز می‌سازند.\\n\\nمناسب برای روز مادر، هدیه خانه جدید یا تشکر از میزبان.	ترکیب گل‌های پاستلی در گلدان سرامیکی سفید؛ هدیه‌ای آماده و ماندگار.	1950000	\N	6	t	f	t	\N	2026-12-01 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000005	دسته گل هورتانسیا و کالا	dasteh-gol-hortensia-kala	هورتانسیا با گل‌های درشت و گرد خود، همیشه ابهت خاصی به دسته‌گل می‌دهد. در این دسته‌گل، هورتانسیای سفید با کالای هلویی و رزهای هم‌رنگ ترکیب شده تا یک دسته‌گل مجلسی و چشم‌گیر بسازد.\\n\\nاین دسته‌گل برای عروسی‌های کوچک، هدیه‌های رسمی و مناسبت‌های خاص طراحی شده است.	هورتانسیای سفید و کالای هلویی؛ دسته‌گلی مجلسی با ابهت.	2450000	2200000	5	t	t	t	\N	2026-10-07 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000006	گل پئونی صورتی	gol-peoni-sorati	پئونی با گلبرگ‌های پُر و عطر ملایم خود، یکی از محبوب‌ترین گل‌های دنیاست. این بسته شامل شاخه‌های تازه پئونی صورتی است که با برگ‌های سبز تزئین شده‌اند.\\n\\nپئونی فصل محدودی دارد؛ وقتی موجود است، از دستش ندهید.	شکوفه‌های بزرگ پئونی؛ لطیف‌ترین هدیه طبیعت.	850000	\N	0	t	f	t	\N	2026-11-26 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000007	دسته گل میخک صورتی	dasteh-gol-mikhak-sorati	میخک، گلی مقاوم و پرگل است که در دسته‌های بزرگ بسیار چشمگیر می‌شود. این دسته‌گل با میخک‌های صورتی تازه برای تولد و روز مادر عالی است؛ هم ماندگاری خوبی دارد و هم قیمت مناسبی.	دسته‌ای پُر و پرگل از میخک‌های صورتی؛ شادی در هر شاخه.	980000	780000	18	t	f	t	\N	2026-11-06 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000008	دسته گل لاله هلندی	dasteh-gol-lale-holandi	لاله نماد بهار، امید و شروع دوباره است. این دسته‌گل با لاله‌های سفید، صورتی و بنفش هلندی برای تبریک موفقیت، هدیه تولد یا هر آغازی تازه انتخاب فوق‌العاده‌ای است.	لاله‌های رنگارنگ هلندی؛ پیام‌آور بهار و شروع تازه.	1250000	\N	0	f	f	t	\N	2026-11-27 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000009	دسته گل پئونی سفید و گل وحشی	dasteh-gol-peoni-sefid	ترکیب پئونی سفید، گل‌های بنفش وحشی و زردهای ملایم، این دسته‌گل را به یک اثر هنری طبیعی تبدیل کرده است. برای عروسی، نامزدی و هدیه‌های خاص طراحی شده و با دقت هنری چیده می‌شود.	پئونی سفید با گل‌های وحشی؛ تابلویی زنده از طبیعت.	2650000	\N	4	t	t	t	t	2026-10-17 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000010	ارکیده فالنوپسیس صورتی (گلدانی)	orkide-falenopsis-sorati	ارکیده فالنوپسیس با گل‌های پروانه‌ای شکل خود، از محبوب‌ترین گیاهان آپارتمانی است. این گیاه گل‌دار در گلدانی سرامیکی سفید تحویل داده می‌شود و با نگهداری درست، سال‌ها مهمان خانه شما خواهد بود.\\n\\nارکیده نور غیرمستقیم و آبیاری هفته‌ای یک‌بار را دوست دارد.	گیاه ارکیده گل‌دار در گلدان سرامیکی؛ ظرافتی که سال‌ها می‌ماند.	3200000	\N	3	t	t	t	\N	2026-11-16 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000011	دسته گل ارکیده سفید	dasteh-gol-orkide-sefid	سفیدی ارکیده، نماد پاکی و احترام است. این دسته‌گل با ارکیده‌های سفید تازه برای مراسم‌های رسمی، تسلیت یا عروسی انتخابی باوقار و شیک است.\\n\\nارکیده گل مقاومی است و در شرایط نگهداری مناسب، طراوت خود را مدت طولانی حفظ می‌کند.	ارکیده‌های سفید خالص؛ وقار و آرامش در یک دسته‌گل.	2850000	2420000	6	t	f	t	\N	2026-10-22 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000012	دسته گل هورتانسیای صورتی	dasteh-gol-hortensia-sorati	هورتانسیای صورتی با گل‌های درشت و رنگ‌بندی رؤیایی، یکی از عکاس‌پسندترین گل‌هاست. این دسته‌گل برای هدیه تولد، تبریک یا تزئین میز پذیرایی عالی است.	گل‌های گرد و پُر هورتانسیا در رنگ‌های صورتی و سبز.	1150000	\N	7	t	f	t	\N	2026-12-04 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000013	دسته گل عروس سفید	dasteh-gol-arus-sefid	رز سفید و برگ‌های سبز، ترکیب همیشگی و بی‌نقص دسته‌گل عروس است. این دسته‌گل با دقت و حوصله برای عروس طراحی می‌شود و با روبان ساتن سفید و گل‌های پرکننده تکمیل می‌گردد.\\n\\nبرای هماهنگی بیشتر با لباس و تم عروسی، قبل از سفارش با ما مشورت کنید.	دسته‌گل عروس کلاسیک با رز سفید؛ برای زیباترین روز زندگی.	3500000	\N	2	t	t	t	\N	2026-09-27 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000014	دسته گل عروس صورتی	dasteh-gol-arus-sorati	برای عروس‌هایی که صورتی را دوست دارند؛ دسته‌گلی رمانتیک با رزهای صورتی، گل‌های سفید و برگ‌های سبز تازه. این دسته‌گل با سلیقه شما هماهنگ می‌شود و در روز عروسی، همراه با روبان‌های ساتن تحویل داده می‌شود.	دسته‌گل عروس رمانتیک با رز و گل‌های صورتی.	3900000	\N	2	t	f	t	\N	2026-10-12 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000015	باکس ژربرا سرخابی (دکور)	boks-zherbera-sorhabi	ژربرا با گل‌های درشت و رنگ‌های شاد، انرژی مثبت را به هر فضایی می‌آورد. این باکس شامل گلدان‌های شیشه‌ای با ژربراهای سرخابی و رز سفید است و برای دکور جشن تولد، سالگرد یا تزئین مغازه فوق‌العاده است.	ژربراهای سرخابی درخشان؛ انرژی و شادی برای هر فضایی.	1700000	\N	9	t	f	t	\N	2026-11-21 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000016	شاخه گل یاس بنفش	shakheh-gol-yas-banafsh	یاس بنفش با عطر بی‌نظیر و گل‌های خوشه‌ای خود، یادآور کوچه‌های بهاری است. این بسته شامل شاخه‌های تازه یاس بنفش است که عطر دل‌انگیز آن، هر اتاقی را پر می‌کند.	شاخه‌های معطر یاس بنفش؛ عطر بهار در خانه شما.	450000	\N	12	t	f	t	\N	2026-11-28 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
d0000000-0000-4000-8000-000000000017	دسته گل رز سفید کلاسیک	dasteh-gol-roz-sefid-klasik	گاهی سادگی، زیباترین انتخاب است. این دسته‌گل با رزهای سفید و برگ‌های سبز در گلدانی شیشه‌ای چیده شده و برای تشکر، تسلیت یا هدیه‌ای مینیمال و شیک مناسب است.	رزهای سفید در گلدان شیشه‌ای؛ سادگی که می‌درخشد.	1650000	\N	8	t	f	t	\N	2026-11-01 17:53:02.027632+00	2026-12-06 17:53:02.027632+00
\.


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.order_items (id, order_id, product_id, product_title, product_image, quantity, unit_price, selected_options) FROM stdin;
ac000000-0000-4000-8000-000000000001	ab000000-0000-4000-8000-000000000001	d0000000-0000-4000-8000-000000000001	دسته گل رز قرمز مخملی	/images/products/roses-red-03.jpg	3	1480000	{"کادوپیچ": "کادوی لوکس با روبان ساتن", "سایز دسته گل": "متوسط — ۲۰ شاخه"}
ac000000-0000-4000-8000-000000000002	ab000000-0000-4000-8000-000000000002	d0000000-0000-4000-8000-000000000001	دسته گل رز قرمز مخملی	/images/products/roses-red-03.jpg	2	1480000	{"سایز دسته گل": "بزرگ — ۳۰ شاخه"}
ac000000-0000-4000-8000-000000000003	ab000000-0000-4000-8000-000000000002	d0000000-0000-4000-8000-000000000011	دسته گل ارکیده سفید	/images/products/orchid-white-01.jpg	1	2420000	{"گلدان": "بدون گلدان"}
ac000000-0000-4000-8000-000000000004	ab000000-0000-4000-8000-000000000003	d0000000-0000-4000-8000-000000000001	دسته گل رز قرمز مخملی	/images/products/roses-red-03.jpg	4	1480000	{"کادوپیچ": "کادوی لوکس با روبان ساتن", "سایز دسته گل": "سلطنتی — ۵۰ شاخه"}
ac000000-0000-4000-8000-000000000005	ab000000-0000-4000-8000-000000000003	d0000000-0000-4000-8000-000000000008	دسته گل لاله هلندی	/images/products/tulips-01.jpg	2	1250000	{}
ac000000-0000-4000-8000-000000000006	ab000000-0000-4000-8000-000000000004	d0000000-0000-4000-8000-000000000002	باکس گل رز کلاسیک	/images/products/hero-roses-pink.jpg	1	2300000	{"سایز باکس": "استاندارد"}
ac000000-0000-4000-8000-000000000007	ab000000-0000-4000-8000-000000000004	d0000000-0000-4000-8000-000000000006	گل پئونی صورتی	/images/products/peony-01.jpg	2	850000	{}
ac000000-0000-4000-8000-000000000008	ab000000-0000-4000-8000-000000000005	d0000000-0000-4000-8000-000000000003	دسته گل رز صورتی ابری	/images/products/dried-02.jpg	2	1450000	{}
ac000000-0000-4000-8000-000000000009	ab000000-0000-4000-8000-000000000006	d0000000-0000-4000-8000-000000000007	دسته گل میخک صورتی	/images/products/carnations-pink-01.jpg	1	980000	{}
ac000000-0000-4000-8000-000000000010	ab000000-0000-4000-8000-000000000007	d0000000-0000-4000-8000-000000000005	دسته گل هورتانسیا و کالا	/images/products/hydrangea-01.jpg	1	2450000	{"کادوپیچ": "کادوی لوکس"}
ac000000-0000-4000-8000-000000000011	ab000000-0000-4000-8000-000000000008	d0000000-0000-4000-8000-000000000001	دسته گل رز قرمز مخملی	/images/products/roses-red-03.jpg	2	1480000	{"سایز دسته گل": "متوسط — ۲۰ شاخه"}
ac000000-0000-4000-8000-000000000012	ab000000-0000-4000-8000-000000000009	d0000000-0000-4000-8000-000000000008	دسته گل لاله هلندی	/images/products/tulips-01.jpg	1	1250000	{}
\.


--
-- Data for Name: product_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.product_categories (product_id, category_id) FROM stdin;
d0000000-0000-4000-8000-000000000001	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000001	c1000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000001	c2000000-0000-4000-8000-000000000002
d0000000-0000-4000-8000-000000000001	c2000000-0000-4000-8000-000000000005
d0000000-0000-4000-8000-000000000002	c1000000-0000-4000-8000-000000000002
d0000000-0000-4000-8000-000000000002	c1000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000002	c2000000-0000-4000-8000-000000000005
d0000000-0000-4000-8000-000000000002	c3000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000003	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000003	c1000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000003	c2000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000003	c2000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000004	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000004	c1000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000004	c2000000-0000-4000-8000-000000000004
d0000000-0000-4000-8000-000000000005	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000005	c1000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000005	c2000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000006	c1000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000006	c2000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000007	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000007	c2000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000007	c2000000-0000-4000-8000-000000000004
d0000000-0000-4000-8000-000000000008	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000008	c2000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000009	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000009	c1000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000009	c2000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000009	c2000000-0000-4000-8000-000000000007
d0000000-0000-4000-8000-000000000010	c1000000-0000-4000-8000-000000000005
d0000000-0000-4000-8000-000000000010	c1000000-0000-4000-8000-000000000008
d0000000-0000-4000-8000-000000000010	c3000000-0000-4000-8000-000000000004
d0000000-0000-4000-8000-000000000011	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000011	c1000000-0000-4000-8000-000000000005
d0000000-0000-4000-8000-000000000011	c2000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000011	c2000000-0000-4000-8000-000000000007
d0000000-0000-4000-8000-000000000012	c1000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000012	c2000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000013	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000013	c2000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000014	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000014	c2000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000014	c2000000-0000-4000-8000-000000000004
d0000000-0000-4000-8000-000000000015	c3000000-0000-4000-8000-000000000002
d0000000-0000-4000-8000-000000000015	c2000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000016	c1000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000016	c2000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000017	c1000000-0000-4000-8000-000000000001
d0000000-0000-4000-8000-000000000017	c1000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000017	c2000000-0000-4000-8000-000000000007
d0000000-0000-4000-8000-000000000017	c2000000-0000-4000-8000-000000000003
\.


--
-- Data for Name: product_images; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.product_images (id, product_id, storage_path, alt_text, display_order) FROM stdin;
e0000000-0000-4000-8000-000000000001	d0000000-0000-4000-8000-000000000001	/images/products/roses-red-03.jpg	دسته گل رز قرمز مخملی	1
e0000000-0000-4000-8000-000000000002	d0000000-0000-4000-8000-000000000002	/images/products/hero-roses-pink.jpg	باکس گل رز کلاسیک	1
e0000000-0000-4000-8000-000000000003	d0000000-0000-4000-8000-000000000003	/images/products/dried-02.jpg	دسته گل رز صورتی ابری	1
e0000000-0000-4000-8000-000000000004	d0000000-0000-4000-8000-000000000004	/images/products/pastel-vase-01.jpg	دسته گل پاستلی در گلدان	1
e0000000-0000-4000-8000-000000000005	d0000000-0000-4000-8000-000000000005	/images/products/hydrangea-01.jpg	دسته گل هورتانسیا و کالا	1
e0000000-0000-4000-8000-000000000006	d0000000-0000-4000-8000-000000000006	/images/products/peony-01.jpg	گل پئونی صورتی	1
e0000000-0000-4000-8000-000000000007	d0000000-0000-4000-8000-000000000007	/images/products/carnations-pink-01.jpg	دسته گل میخک صورتی	1
e0000000-0000-4000-8000-000000000008	d0000000-0000-4000-8000-000000000008	/images/products/tulips-01.jpg	دسته گل لاله هلندی	1
e0000000-0000-4000-8000-000000000009	d0000000-0000-4000-8000-000000000009	/images/products/peony-table-01.jpg	دسته گل پئونی سفید و گل وحشی	1
e0000000-0000-4000-8000-000000000010	d0000000-0000-4000-8000-000000000010	/images/products/orchid-pot-01.jpg	ارکیده فالنوپسیس صورتی گلدانی	1
e0000000-0000-4000-8000-000000000011	d0000000-0000-4000-8000-000000000011	/images/products/orchid-white-01.jpg	دسته گل ارکیده سفید	1
e0000000-0000-4000-8000-000000000012	d0000000-0000-4000-8000-000000000012	/images/products/hydrangea-03.jpg	دسته گل هورتانسیای صورتی	1
e0000000-0000-4000-8000-000000000013	d0000000-0000-4000-8000-000000000013	/images/products/bridal-white-01.jpg	دسته گل عروس سفید	1
e0000000-0000-4000-8000-000000000014	d0000000-0000-4000-8000-000000000014	/images/products/bridal-white-02.jpg	دسته گل عروس صورتی	1
e0000000-0000-4000-8000-000000000015	d0000000-0000-4000-8000-000000000015	/images/products/magenta-01.jpg	باکس ژربرا سرخابی	1
e0000000-0000-4000-8000-000000000016	d0000000-0000-4000-8000-000000000016	/images/products/lilacs-01.jpg	شاخه گل یاس بنفش	1
e0000000-0000-4000-8000-000000000017	d0000000-0000-4000-8000-000000000017	/images/products/roses-pink-01.jpg	دسته گل رز سفید کلاسیک	1
\.


--
-- Data for Name: product_options; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.product_options (id, product_id, title, option_type, options, required) FROM stdin;
f0000000-0000-4000-8000-000000000001	d0000000-0000-4000-8000-000000000001	سایز دسته گل	radio	[{"label": "متوسط — ۲۰ شاخه", "price": 0}, {"label": "بزرگ — ۳۰ شاخه", "price": 900000}, {"label": "سلطنتی — ۵۰ شاخه", "price": 1800000}]	t
f0000000-0000-4000-8000-000000000002	d0000000-0000-4000-8000-000000000001	کادوپیچ	select	[{"label": "کاغذ کرافت ساده", "price": 0}, {"label": "کادوی لوکس با روبان ساتن", "price": 120000}]	t
f0000000-0000-4000-8000-000000000003	d0000000-0000-4000-8000-000000000001	کارت پیام	select	[{"label": "بدون کارت", "price": 0}, {"label": "کارت ساده", "price": 30000}, {"label": "کارت دست‌ساز", "price": 90000}]	f
f0000000-0000-4000-8000-000000000004	d0000000-0000-4000-8000-000000000002	سایز باکس	radio	[{"label": "استاندارد", "price": 0}, {"label": "بزرگ", "price": 700000}]	t
f0000000-0000-4000-8000-000000000005	d0000000-0000-4000-8000-000000000002	کارت پیام	select	[{"label": "بدون کارت", "price": 0}, {"label": "کارت ساده", "price": 30000}, {"label": "کارت دست‌ساز", "price": 90000}]	f
f0000000-0000-4000-8000-000000000006	d0000000-0000-4000-8000-000000000011	گلدان	select	[{"label": "بدون گلدان", "price": 0}, {"label": "گلدان شیشه‌ای", "price": 450000}]	t
f0000000-0000-4000-8000-000000000007	d0000000-0000-4000-8000-000000000010	گلدان	select	[{"label": "سرامیکی سفید", "price": 0}, {"label": "سرامیکی طرح‌دار", "price": 350000}]	t
f0000000-0000-4000-8000-000000000008	d0000000-0000-4000-8000-000000000013	استایل دسته گل	radio	[{"label": "گرد کلاسیک", "price": 0}, {"label": "آبشاری", "price": 600000}]	t
f0000000-0000-4000-8000-000000000009	d0000000-0000-4000-8000-000000000005	کادوپیچ	select	[{"label": "کاغذ ساده", "price": 0}, {"label": "کادوی لوکس", "price": 120000}]	t
\.


--
-- Data for Name: tags; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tags (id, title, slug, color, type, display_order) FROM stdin;
b0000000-0000-4000-8000-000000000001	جدید	new	#9BAA91	automatic	1
b0000000-0000-4000-8000-000000000002	پرفروش	best-seller	#C9A45C	automatic	2
b0000000-0000-4000-8000-000000000003	ویژه	special	#542342	manual	3
b0000000-0000-4000-8000-000000000004	تخفیف‌دار	discounted	#B3545F	automatic	4
b0000000-0000-4000-8000-000000000005	ناموجود	out-of-stock	#8B8580	automatic	5
b0000000-0000-4000-8000-000000000006	انتخاب طراح	designer-pick	#737D5B	manual	6
\.


--
-- Data for Name: product_tags; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.product_tags (product_id, tag_id) FROM stdin;
d0000000-0000-4000-8000-000000000001	b0000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000005	b0000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000005	b0000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000009	b0000000-0000-4000-8000-000000000006
d0000000-0000-4000-8000-000000000010	b0000000-0000-4000-8000-000000000003
d0000000-0000-4000-8000-000000000013	b0000000-0000-4000-8000-000000000003
\.


--
-- Data for Name: profiles; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.profiles (id, email, full_name, role, created_at) FROM stdin;
aaaaaaaa-0000-4000-8000-000000000001	admin@goleghashang.ir	مدیر گل قشنگ	admin	2026-12-06 17:53:02.027632+00
\.


--
-- Data for Name: store_settings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.store_settings (key, value, updated_at) FROM stdin;
new_product_days	14	2026-12-06 17:53:02.027632+00
free_delivery_threshold	3000000	2026-12-06 17:53:02.027632+00
delivery_fee	120000	2026-12-06 17:53:02.027632+00
announcement	ارسال رایگان برای سفارش‌های بالای ۳ میلیون تومان	2026-12-06 17:53:02.027632+00
\.


--
-- Data for Name: messages_2026_12_05; Type: TABLE DATA; Schema: realtime; Owner: supabase_realtime_admin
--

COPY realtime.messages_2026_12_05 (topic, extension, payload, event, private, updated_at, inserted_at, id, binary_payload, skip_broadcast, expires_at) FROM stdin;
\.


--
-- Data for Name: messages_2026_12_06; Type: TABLE DATA; Schema: realtime; Owner: supabase_realtime_admin
--

COPY realtime.messages_2026_12_06 (topic, extension, payload, event, private, updated_at, inserted_at, id, binary_payload, skip_broadcast, expires_at) FROM stdin;
\.


--
-- Data for Name: messages_2026_12_07; Type: TABLE DATA; Schema: realtime; Owner: supabase_realtime_admin
--

COPY realtime.messages_2026_12_07 (topic, extension, payload, event, private, updated_at, inserted_at, id, binary_payload, skip_broadcast, expires_at) FROM stdin;
\.


--
-- Data for Name: messages_2026_12_08; Type: TABLE DATA; Schema: realtime; Owner: supabase_realtime_admin
--

COPY realtime.messages_2026_12_08 (topic, extension, payload, event, private, updated_at, inserted_at, id, binary_payload, skip_broadcast, expires_at) FROM stdin;
\.


--
-- Data for Name: messages_2026_12_09; Type: TABLE DATA; Schema: realtime; Owner: supabase_realtime_admin
--

COPY realtime.messages_2026_12_09 (topic, extension, payload, event, private, updated_at, inserted_at, id, binary_payload, skip_broadcast, expires_at) FROM stdin;
\.


--
-- Data for Name: schema_migrations; Type: TABLE DATA; Schema: realtime; Owner: supabase_admin
--

COPY realtime.schema_migrations (version, inserted_at) FROM stdin;
20211116024918	2026-12-06 17:52:58
20211116045059	2026-12-06 17:52:58
20211116050929	2026-12-06 17:52:58
20211116051442	2026-12-06 17:52:58
20211116212300	2026-12-06 17:52:58
20211116213355	2026-12-06 17:52:58
20211116213934	2026-12-06 17:52:58
20211116214523	2026-12-06 17:52:58
20211122062447	2026-12-06 17:52:58
20211124070109	2026-12-06 17:52:58
20211202204204	2026-12-06 17:52:58
20211202204605	2026-12-06 17:52:58
20211210212804	2026-12-06 17:52:58
20211228014915	2026-12-06 17:52:58
20220107221237	2026-12-06 17:52:58
20220228202821	2026-12-06 17:52:58
20220312004840	2026-12-06 17:52:58
20220603231003	2026-12-06 17:52:58
20220603232444	2026-12-06 17:52:58
20220615214548	2026-12-06 17:52:58
20220712093339	2026-12-06 17:52:58
20220908172859	2026-12-06 17:52:58
20220916233421	2026-12-06 17:52:58
20230119133233	2026-12-06 17:52:58
20230128025114	2026-12-06 17:52:58
20230128025212	2026-12-06 17:52:58
20230227211149	2026-12-06 17:52:58
20230228184745	2026-12-06 17:52:58
20230308225145	2026-12-06 17:52:58
20230328144023	2026-12-06 17:52:58
20231018144023	2026-12-06 17:52:58
20231204144023	2026-12-06 17:52:58
20231204144024	2026-12-06 17:52:58
20231204144025	2026-12-06 17:52:58
20240108234812	2026-12-06 17:52:58
20240109165339	2026-12-06 17:52:58
20240227174441	2026-12-06 17:52:58
20240311171622	2026-12-06 17:52:58
20240321100241	2026-12-06 17:52:58
20240401105812	2026-12-06 17:52:58
20240418121054	2026-12-06 17:52:58
20240523004032	2026-12-06 17:52:58
20240618124746	2026-12-06 17:52:58
20240801235015	2026-12-06 17:52:58
20240805133720	2026-12-06 17:52:58
20240827160934	2026-12-06 17:52:58
20240919163303	2026-12-06 17:52:58
20240919163305	2026-12-06 17:52:58
20241019105805	2026-12-06 17:52:58
20241030150047	2026-12-06 17:52:58
20241108114728	2026-12-06 17:52:58
20241121104152	2026-12-06 17:52:58
20241130184212	2026-12-06 17:52:58
20241220035512	2026-12-06 17:52:58
20241220123912	2026-12-06 17:52:58
20241224161212	2026-12-06 17:52:58
20250107150512	2026-12-06 17:52:58
20250110162412	2026-12-06 17:52:58
20250123174212	2026-12-06 17:52:58
20250128220012	2026-12-06 17:52:58
20250506224012	2026-12-06 17:52:58
20250523164012	2026-12-06 17:52:58
20250714121412	2026-12-06 17:52:58
20250905041441	2026-12-06 17:52:58
20251103001201	2026-12-06 17:52:58
20251120212548	2026-12-06 17:52:58
20251120215549	2026-12-06 17:52:58
20260218120000	2026-12-06 17:52:58
20260326120000	2026-12-06 17:52:58
20260514120000	2026-12-06 17:52:58
20260527120000	2026-12-06 17:52:58
20260528120000	2026-12-06 17:52:58
20260603120000	2026-12-06 17:52:58
20260605120000	2026-12-06 17:52:58
20260606110000	2026-12-06 17:52:58
20260616120000	2026-12-06 17:52:58
20260624120000	2026-12-06 17:52:58
20260626120000	2026-12-06 17:52:58
20260706120000	2026-12-06 17:52:58
20260707120000	2026-12-06 17:52:58
20260709120000	2026-12-06 17:52:58
20260714120000	2026-12-06 17:52:58
20260827120000	2026-12-06 17:52:58
20260914120000	2026-12-06 17:52:58
20260916120000	2026-12-06 17:52:58
20260922120000	2026-12-06 17:52:58
20260925120000	2026-12-06 17:52:58
20260928120000	2026-12-06 17:52:58
20261002120000	2026-12-06 17:52:58
20261007120000	2026-12-06 17:52:58
20261008120000	2026-12-06 17:52:58
20261009120000	2026-12-06 17:52:58
20261022120000	2026-12-06 17:52:58
20261027120000	2026-12-06 17:52:58
20261029120000	2026-12-06 17:52:58
20261103130000	2026-12-06 17:52:58
20261107120000	2026-12-06 17:52:58
20261111120000	2026-12-06 17:52:58
\.


--
-- Data for Name: subscription; Type: TABLE DATA; Schema: realtime; Owner: supabase_realtime_admin
--

COPY realtime.subscription (id, subscription_id, entity, filters, claims, created_at, action_filter, selected_columns) FROM stdin;
\.


--
-- Data for Name: buckets; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.buckets (id, name, owner, created_at, updated_at, public, avif_autodetection, file_size_limit, allowed_mime_types, owner_id, type, versioning_status, lifecycle_configuration, lifecycle_configuration_generation) FROM stdin;
media	media	\N	2026-12-06 17:53:01.946923+00	2026-12-06 17:53:01.946923+00	t	f	\N	\N	\N	STANDARD	DISABLED	\N	\N
\.


--
-- Data for Name: bucket_lifecycle_states; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.bucket_lifecycle_states (bucket_id, generation, next_run_at, claim_id, claim_until, continuation, last_started_at, last_completed_at, last_success_at, last_result, failure_count, last_error, updated_at) FROM stdin;
\.


--
-- Data for Name: buckets_analytics; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.buckets_analytics (name, type, format, created_at, updated_at, id, deleted_at) FROM stdin;
\.


--
-- Data for Name: iceberg_namespaces; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.iceberg_namespaces (id, bucket_name, name, created_at, updated_at, metadata, catalog_id) FROM stdin;
\.


--
-- Data for Name: iceberg_tables; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.iceberg_tables (id, namespace_id, bucket_name, name, location, created_at, updated_at, remote_table_id, shard_key, shard_id, catalog_id) FROM stdin;
\.


--
-- Data for Name: lifecycle_abandoned_artifacts; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.lifecycle_abandoned_artifacts (bucket_id, key, name, version, attempted_at) FROM stdin;
\.


--
-- Data for Name: migrations; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.migrations (id, name, hash, executed_at) FROM stdin;
0	create-migrations-table	e18db593bcde2aca2a408c4d1100f6abba2195df	2026-12-06 17:53:00.594673
1	initialmigration	6ab16121fbaa08bbd11b712d05f358f9b555d777	2026-12-06 17:53:00.599596
2	storage-schema	cdc19a79b298ce37cc730487821a1a7b06b98105	2026-12-06 17:53:00.604159
3	pathtoken-column	2cb1b0004b817b29d5b0a971af16bafeede4b70d	2026-12-06 17:53:00.610956
4	add-migrations-rls	427c5b63fe1c5937495d9c635c263ee7a5905058	2026-12-06 17:53:00.615312
5	add-size-functions	79e081a1455b63666c1294a440f8ad4b1e6a7f84	2026-12-06 17:53:00.6173
6	change-column-name-in-get-size	ded78e2f1b5d7e616117897e6443a925965b30d2	2026-12-06 17:53:00.619515
7	add-rls-to-buckets	e7e7f86adbc51049f341dfe8d30256c1abca17aa	2026-12-06 17:53:00.62197
8	add-public-to-buckets	fd670db39ed65f9d08b01db09d6202503ca2bab3	2026-12-06 17:53:00.623791
9	fix-search-function	af597a1b590c70519b464a4ab3be54490712796b	2026-12-06 17:53:00.625753
10	search-files-search-function	b595f05e92f7e91211af1bbfe9c6a13bb3391e16	2026-12-06 17:53:00.627626
11	add-trigger-to-auto-update-updated_at-column	7425bdb14366d1739fa8a18c83100636d74dcaa2	2026-12-06 17:53:00.629897
12	add-automatic-avif-detection-flag	8e92e1266eb29518b6a4c5313ab8f29dd0d08df9	2026-12-06 17:53:00.632135
13	add-bucket-custom-limits	cce962054138135cd9a8c4bcd531598684b25e7d	2026-12-06 17:53:00.633993
14	use-bytes-for-max-size	941c41b346f9802b411f06f30e972ad4744dad27	2026-12-06 17:53:00.635974
15	add-can-insert-object-function	934146bc38ead475f4ef4b555c524ee5d66799e5	2026-12-06 17:53:00.645896
16	add-version	76debf38d3fd07dcfc747ca49096457d95b1221b	2026-12-06 17:53:00.647868
17	drop-owner-foreign-key	f1cbb288f1b7a4c1eb8c38504b80ae2a0153d101	2026-12-06 17:53:00.649817
18	add_owner_id_column_deprecate_owner	e7a511b379110b08e2f214be852c35414749fe66	2026-12-06 17:53:00.651897
19	alter-default-value-objects-id	02e5e22a78626187e00d173dc45f58fa66a4f043	2026-12-06 17:53:00.654021
20	list-objects-with-delimiter	cd694ae708e51ba82bf012bba00caf4f3b6393b7	2026-12-06 17:53:00.655797
21	s3-multipart-uploads	8c804d4a566c40cd1e4cc5b3725a664a9303657f	2026-12-06 17:53:00.658396
22	s3-multipart-uploads-big-ints	9737dc258d2397953c9953d9b86920b8be0cdb73	2026-12-06 17:53:00.664179
23	optimize-search-function	9d7e604cddc4b56a5422dc68c9313f4a1b6f132c	2026-12-06 17:53:00.668557
24	operation-function	8312e37c2bf9e76bbe841aa5fda889206d2bf8aa	2026-12-06 17:53:00.670463
25	custom-metadata	d974c6057c3db1c1f847afa0e291e6165693b990	2026-12-06 17:53:00.672562
26	objects-prefixes	215cabcb7f78121892a5a2037a09fedf9a1ae322	2026-12-06 17:53:00.675051
27	search-v2	859ba38092ac96eb3964d83bf53ccc0b141663a6	2026-12-06 17:53:00.677148
28	object-bucket-name-sorting	c73a2b5b5d4041e39705814fd3a1b95502d38ce4	2026-12-06 17:53:00.679153
29	create-prefixes	ad2c1207f76703d11a9f9007f821620017a66c21	2026-12-06 17:53:00.680629
30	update-object-levels	2be814ff05c8252fdfdc7cfb4b7f5c7e17f0bed6	2026-12-06 17:53:00.682534
31	objects-level-index	b40367c14c3440ec75f19bbce2d71e914ddd3da0	2026-12-06 17:53:00.684178
32	backward-compatible-index-on-objects	e0c37182b0f7aee3efd823298fb3c76f1042c0f7	2026-12-06 17:53:00.685967
33	backward-compatible-index-on-prefixes	b480e99ed951e0900f033ec4eb34b5bdcb4e3d49	2026-12-06 17:53:00.687608
34	optimize-search-function-v1	ca80a3dc7bfef894df17108785ce29a7fc8ee456	2026-12-06 17:53:00.689507
35	add-insert-trigger-prefixes	458fe0ffd07ec53f5e3ce9df51bfdf4861929ccc	2026-12-06 17:53:00.690918
36	optimise-existing-functions	6ae5fca6af5c55abe95369cd4f93985d1814ca8f	2026-12-06 17:53:00.692478
37	add-bucket-name-length-trigger	3944135b4e3e8b22d6d4cbb568fe3b0b51df15c1	2026-12-06 17:53:00.694178
38	iceberg-catalog-flag-on-buckets	02716b81ceec9705aed84aa1501657095b32e5c5	2026-12-06 17:53:00.696565
39	add-search-v2-sort-support	6706c5f2928846abee18461279799ad12b279b78	2026-12-06 17:53:00.705658
40	fix-prefix-race-conditions-optimized	7ad69982ae2d372b21f48fc4829ae9752c518f6b	2026-12-06 17:53:00.707377
41	add-object-level-update-trigger	07fcf1a22165849b7a029deed059ffcde08d1ae0	2026-12-06 17:53:00.709098
42	rollback-prefix-triggers	771479077764adc09e2ea2043eb627503c034cd4	2026-12-06 17:53:00.710587
43	fix-object-level	84b35d6caca9d937478ad8a797491f38b8c2979f	2026-12-06 17:53:00.71214
44	vector-bucket-type	99c20c0ffd52bb1ff1f32fb992f3b351e3ef8fb3	2026-12-06 17:53:00.713647
45	vector-buckets	049e27196d77a7cb76497a85afae669d8b230953	2026-12-06 17:53:00.715708
46	buckets-objects-grants	fedeb96d60fefd8e02ab3ded9fbde05632f84aed	2026-12-06 17:53:00.719717
47	iceberg-table-metadata	649df56855c24d8b36dd4cc1aeb8251aa9ad42c2	2026-12-06 17:53:00.72171
48	iceberg-catalog-ids	e0e8b460c609b9999ccd0df9ad14294613eed939	2026-12-06 17:53:00.723813
49	buckets-objects-grants-postgres	072b1195d0d5a2f888af6b2302a1938dd94b8b3d	2026-12-06 17:53:00.738555
50	search-v2-optimised	6323ac4f850aa14e7387eb32102869578b5bd478	2026-12-06 17:53:00.741586
51	index-backward-compatible-search	2ee395d433f76e38bcd3856debaf6e0e5b674011	2026-12-06 17:53:00.751965
52	drop-not-used-indexes-and-functions	5cc44c8696749ac11dd0dc37f2a3802075f3a171	2026-12-06 17:53:00.753276
53	drop-index-lower-name	d0cb18777d9e2a98ebe0bc5cc7a42e57ebe41854	2026-12-06 17:53:00.757839
54	drop-index-object-level	6289e048b1472da17c31a7eba1ded625a6457e67	2026-12-06 17:53:00.759367
55	prevent-direct-deletes	262a4798d5e0f2e7c8970232e03ce8be695d5819	2026-12-06 17:53:00.760553
56	fix-optimized-search-function	b823ed1e418101032fa01374edc9a436e54e3ed4	2026-12-06 17:53:00.763125
57	s3-multipart-uploads-metadata	f127886e00d1b374fadbc7c6b31e09336aad5287	2026-12-06 17:53:00.765637
58	operation-ergonomics	00ca5d483b3fe0d522133d9002ccc5df98365120	2026-12-06 17:53:00.767204
59	drop-unused-functions	38456f13e39691c2bbb4b5151d0d1cdbabd4a8c4	2026-12-06 17:53:00.769299
60	optimize-existing-functions-again	db35e1c91a9201e59f4fef8d972c2f277d68b157	2026-12-06 17:53:00.771175
61	mark-filename-immutable	fe0096517ae9d60aaec1d110172ba9036dc66bb7	2026-12-06 17:53:00.773231
62	object-versioning-core	c6567e688f8c4a76887e7c1b117b2d58f4feccba	2026-12-06 17:53:00.775752
63	fix-search-name-relative-to-prefix	c7485e417624f795ce8bb2da21927f48e088904d	2026-12-06 17:53:00.779096
64	fix-search-by-timestamp-sqli	0af424ecd388a39bb1645184b222185a12149675	2026-12-06 17:53:00.781909
65	objects-key-version-index	da319c4b89ba800ce795d1b699f3a70675138058	2026-12-06 17:53:00.788452
66	objects-current-version-index	191466c93aa2c46a00e36505577c5fcab8d7cb4b	2026-12-06 17:53:00.793474
67	objects-null-version-index	15bfe8c35b66642b6c78ba60060fa8793bd2207a	2026-12-06 17:53:00.798906
68	bucket-lifecycle-configuration	3c08f6f889922f399519722a932b51007c11bebc	2026-12-06 17:53:00.800235
69	validate-bucket-lifecycle-constraints	4febacaaaa0e61e2b783bef081fe03a287e65eb3	2026-12-06 17:53:00.8041
70	list-objects-with-versions	5c17c3777616cd8d7b18b82835525fa3205af57b	2026-12-06 17:53:00.806939
71	objects-delete-marker-index	6d14858e66c66f8d6accf8a2630aefd1527fddba	2026-12-06 17:53:00.818996
72	drop-bucketid-objname-index	302beb09e1b469d7d4db19566f2389d280b64aa3	2026-12-06 17:53:00.824763
73	revoke-grants-to-unused-operations	ba9244051be09f22f714fc0170a2539f8b5f0e68	2026-12-06 17:53:00.825996
74	unlock-object-versioning	dacb58ecb37678de855505b3e1c5aec0d5df7894	2026-12-06 17:53:00.828402
75	enforce-bucket-lifecycle-update-role	8454a556116c985db857d3b99de94a31a68ad273	2026-12-06 17:53:00.830333
76	noncurrent-lifecycle	052cbe11956fd14b85861fc19537c0303b73010e	2026-12-06 17:53:00.832023
77	noncurrent-lifecycle-archived-order-index	d68b03438a987aa1324a0fca68f7078cb2ffb849	2026-12-06 17:53:00.840972
78	noncurrent-lifecycle-archived-due-index	c82ba0e577ec5c3496b1077ff385ce4645497698	2026-12-06 17:53:00.846562
79	lifecycle-writer-coordination	3b38458424d2099e6b2e3cb4233590060f527fe1	2026-12-06 17:53:00.847771
80	revoke-extra-lifecycle-postgres-grants	18cfbf5c5b356469e1e95f3aa1b59ba111d82a06	2026-12-06 17:53:00.855241
81	s3-multipart-uploads-parts-index	ffc7c8ec576435de8231e5d2f5b3f76679fde502	2026-12-06 17:53:00.861551
\.


--
-- Data for Name: objects; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.objects (id, bucket_id, name, owner, created_at, updated_at, last_accessed_at, metadata, version, owner_id, user_metadata, archived_at, is_delete_marker, is_versioned) FROM stdin;
\.


--
-- Data for Name: s3_multipart_uploads; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.s3_multipart_uploads (id, in_progress_size, upload_signature, bucket_id, key, version, owner_id, created_at, user_metadata, metadata) FROM stdin;
\.


--
-- Data for Name: s3_multipart_uploads_parts; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

COPY storage.s3_multipart_uploads_parts (id, upload_id, size, part_number, bucket_id, key, etag, owner_id, version, created_at) FROM stdin;
\.


--
-- Data for Name: hooks; Type: TABLE DATA; Schema: supabase_functions; Owner: supabase_functions_admin
--

COPY supabase_functions.hooks (id, hook_table_id, hook_name, created_at, request_id) FROM stdin;
\.


--
-- Data for Name: migrations; Type: TABLE DATA; Schema: supabase_functions; Owner: supabase_functions_admin
--

COPY supabase_functions.migrations (version, inserted_at) FROM stdin;
initial	2026-12-06 17:52:54.085811+00
20210809183423_update_grants	2026-12-06 17:52:54.085811+00
\.


--
-- Data for Name: schema_migrations; Type: TABLE DATA; Schema: supabase_migrations; Owner: postgres
--

COPY supabase_migrations.schema_migrations (version, statements, name) FROM stdin;
00001	{"-- =====================================================================\r\n--  گل قشنگ (Goleghashang) — schema, RLS & functions\r\n--  Target: self-hosted Supabase (PostgreSQL 15+)\r\n-- =====================================================================\r\n\r\ncreate extension if not exists pgcrypto","-- GoTrue (Auth) migrations expect to own the auth schema functions.\r\n-- The image bootstraps them as postgres; hand ownership to supabase_auth_admin.\r\ndo $$\r\ndeclare\r\n  f record;\r\nbegin\r\n  for f in\r\n    select p.oid::regprocedure as fn\r\n    from pg_proc p\r\n    join pg_namespace n on n.oid = p.pronamespace\r\n    where n.nspname = 'auth'\r\n  loop\r\n    execute format('alter function %s owner to supabase_auth_admin', f.fn);\r\n  end loop;\r\nend $$","-- ---------------------------------------------------------------------\r\n-- Tables\r\n-- ---------------------------------------------------------------------\r\n\r\ncreate table if not exists public.profiles (\r\n  id uuid primary key references auth.users(id) on delete cascade,\r\n  email text,\r\n  full_name text not null default '',\r\n  role text not null default 'customer' check (role in ('customer', 'admin')),\r\n  created_at timestamptz not null default now()\r\n)","create table if not exists public.categories (\r\n  id uuid primary key default gen_random_uuid(),\r\n  title text not null,\r\n  slug text not null unique,\r\n  description text,\r\n  image_path text,\r\n  parent_id uuid references public.categories(id) on delete set null,\r\n  \\"group\\" text not null default 'flowers' check (\\"group\\" in ('flowers', 'occasions', 'products')),\r\n  display_order int not null default 0,\r\n  created_at timestamptz not null default now()\r\n)","create table if not exists public.products (\r\n  id uuid primary key default gen_random_uuid(),\r\n  title text not null,\r\n  slug text not null unique,\r\n  description text,\r\n  short_description text,\r\n  price bigint not null check (price >= 0),\r\n  sale_price bigint,\r\n  stock_quantity int not null default 0,\r\n  is_available boolean not null default true,\r\n  is_featured boolean not null default false,\r\n  is_published boolean not null default false,\r\n  best_seller_override boolean,               -- null = automatic from real order data\r\n  created_at timestamptz not null default now(),\r\n  updated_at timestamptz not null default now()\r\n)","create table if not exists public.product_images (\r\n  id uuid primary key default gen_random_uuid(),\r\n  product_id uuid not null references public.products(id) on delete cascade,\r\n  storage_path text not null,\r\n  alt_text text,\r\n  display_order int not null default 0\r\n)","create table if not exists public.product_categories (\r\n  product_id uuid not null references public.products(id) on delete cascade,\r\n  category_id uuid not null references public.categories(id) on delete cascade,\r\n  primary key (product_id, category_id)\r\n)","create table if not exists public.tags (\r\n  id uuid primary key default gen_random_uuid(),\r\n  title text not null,\r\n  slug text not null unique,\r\n  color text,\r\n  type text not null default 'manual' check (type in ('automatic', 'manual')),\r\n  display_order int not null default 0\r\n)","create table if not exists public.product_tags (\r\n  product_id uuid not null references public.products(id) on delete cascade,\r\n  tag_id uuid not null references public.tags(id) on delete cascade,\r\n  primary key (product_id, tag_id)\r\n)","create table if not exists public.product_options (\r\n  id uuid primary key default gen_random_uuid(),\r\n  product_id uuid not null references public.products(id) on delete cascade,\r\n  title text not null,\r\n  option_type text not null default 'select' check (option_type in ('select', 'radio', 'checkbox')),\r\n  options jsonb not null default '[]'::jsonb,\r\n  required boolean not null default false\r\n)","create table if not exists public.customers (\r\n  id uuid primary key default gen_random_uuid(),\r\n  name text not null,\r\n  phone text not null unique,\r\n  email text,\r\n  created_at timestamptz not null default now()\r\n)","create table if not exists public.orders (\r\n  id uuid primary key default gen_random_uuid(),\r\n  customer_id uuid references public.customers(id) on delete set null,\r\n  order_number text not null unique,\r\n  status text not null default 'pending_payment'\r\n    check (status in ('pending_payment', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled')),\r\n  subtotal bigint not null default 0,\r\n  delivery_fee bigint not null default 0,\r\n  total bigint not null default 0,\r\n  customer_name text not null,\r\n  customer_phone text not null,\r\n  delivery_date date,\r\n  delivery_time text,\r\n  recipient_name text,\r\n  recipient_phone text,\r\n  delivery_address text not null,\r\n  gift_message text,\r\n  notes text,\r\n  internal_notes text,\r\n  created_at timestamptz not null default now()\r\n)","create table if not exists public.order_items (\r\n  id uuid primary key default gen_random_uuid(),\r\n  order_id uuid not null references public.orders(id) on delete cascade,\r\n  product_id uuid references public.products(id) on delete set null,\r\n  product_title text not null,\r\n  product_image text,\r\n  quantity int not null check (quantity > 0),\r\n  unit_price bigint not null,\r\n  selected_options jsonb not null default '{}'::jsonb\r\n)","create table if not exists public.store_settings (\r\n  key text primary key,\r\n  value text not null,\r\n  updated_at timestamptz not null default now()\r\n)","create table if not exists public.blog_posts (\r\n  id uuid primary key default gen_random_uuid(),\r\n  title text not null,\r\n  slug text not null unique,\r\n  excerpt text,\r\n  content text,\r\n  image_path text,\r\n  category text,\r\n  is_published boolean not null default false,\r\n  created_at timestamptz not null default now()\r\n)","create table if not exists public.newsletter_subscribers (\r\n  email text primary key,\r\n  created_at timestamptz not null default now()\r\n)","create table if not exists public.contact_messages (\r\n  id uuid primary key default gen_random_uuid(),\r\n  name text not null,\r\n  phone text not null,\r\n  subject text not null,\r\n  message text not null,\r\n  is_read boolean not null default false,\r\n  created_at timestamptz not null default now()\r\n)","-- ---------------------------------------------------------------------\r\n-- Indexes\r\n-- ---------------------------------------------------------------------\r\n\r\ncreate index if not exists idx_products_slug on public.products(slug)","create index if not exists idx_products_published on public.products(is_published)","create index if not exists idx_products_featured on public.products(is_featured)","create index if not exists idx_product_categories_category on public.product_categories(category_id)","create index if not exists idx_product_images_product on public.product_images(product_id)","create index if not exists idx_order_items_product on public.order_items(product_id)","create index if not exists idx_orders_status on public.orders(status)","create index if not exists idx_orders_created on public.orders(created_at desc)","create index if not exists idx_blog_posts_published on public.blog_posts(is_published)","-- ---------------------------------------------------------------------\r\n-- Triggers\r\n-- ---------------------------------------------------------------------\r\n\r\ncreate or replace function public.set_updated_at()\r\nreturns trigger language plpgsql as $$\r\nbegin\r\n  new.updated_at = now();\r\n  return new;\r\nend $$","drop trigger if exists products_set_updated_at on public.products","create trigger products_set_updated_at\r\n  before update on public.products\r\n  for each row execute function public.set_updated_at()","create or replace function public.handle_new_user()\r\nreturns trigger\r\nlanguage plpgsql\r\nsecurity definer\r\nset search_path = public\r\nas $$\r\nbegin\r\n  insert into public.profiles (id, email, full_name, role)\r\n  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'customer')\r\n  on conflict (id) do nothing;\r\n  return new;\r\nend $$","drop trigger if exists on_auth_user_created on auth.users","create trigger on_auth_user_created\r\n  after insert on auth.users\r\n  for each row execute function public.handle_new_user()","-- ---------------------------------------------------------------------\r\n-- Functions\r\n-- ---------------------------------------------------------------------\r\n\r\ncreate or replace function public.generate_order_number()\r\nreturns text\r\nlanguage plpgsql\r\nas $$\r\ndeclare\r\n  n text;\r\nbegin\r\n  n := 'GQ-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 5));\r\n  return n;\r\nend $$","-- Real best-seller counts from actual completed orders (security definer).\r\ncreate or replace function public.get_best_seller_counts()\r\nreturns table(product_id uuid, total_qty bigint)\r\nlanguage sql\r\nstable\r\nsecurity definer\r\nset search_path = public\r\nas $$\r\n  select oi.product_id, sum(oi.quantity)::bigint\r\n  from public.order_items oi\r\n  join public.orders o on o.id = oi.order_id\r\n  where o.status in ('paid', 'preparing', 'shipped', 'delivered')\r\n    and oi.product_id is not null\r\n  group by oi.product_id\r\n$$","grant execute on function public.get_best_seller_counts() to anon, authenticated","-- Atomic, validated order creation used by the public checkout flow.\r\ncreate or replace function public.create_order(\r\n  p_customer_name text,\r\n  p_customer_phone text,\r\n  p_delivery_address text,\r\n  p_delivery_date date,\r\n  p_delivery_time text,\r\n  p_recipient_name text,\r\n  p_recipient_phone text,\r\n  p_gift_message text,\r\n  p_notes text,\r\n  p_items jsonb\r\n)\r\nreturns uuid\r\nlanguage plpgsql\r\nsecurity definer\r\nset search_path = public\r\nas $$\r\ndeclare\r\n  v_customer uuid;\r\n  v_order uuid;\r\n  v_subtotal bigint := 0;\r\n  v_fee bigint;\r\n  v_free_threshold bigint;\r\n  item record;\r\n  v_unit bigint;\r\n  v_title text;\r\n  v_image text;\r\n  v_available boolean;\r\nbegin\r\n  if length(trim(p_customer_name)) < 2 then\r\n    raise exception 'INVALID_NAME';\r\n  end if;\r\n  if length(regexp_replace(trim(p_customer_phone), '\\\\D', '', 'g')) < 7 then\r\n    raise exception 'INVALID_PHONE';\r\n  end if;\r\n  if length(trim(p_delivery_address)) < 5 then\r\n    raise exception 'INVALID_ADDRESS';\r\n  end if;\r\n  if p_items is null or jsonb_array_length(p_items) = 0 then\r\n    raise exception 'EMPTY_CART';\r\n  end if;\r\n\r\n  select coalesce((select value::bigint from public.store_settings where key = 'delivery_fee'), 120000) into v_fee;\r\n  select coalesce((select value::bigint from public.store_settings where key = 'free_delivery_threshold'), 3000000) into v_free_threshold;\r\n\r\n  insert into public.customers (name, phone)\r\n  values (trim(p_customer_name), trim(p_customer_phone))\r\n  on conflict (phone) do update set name = excluded.name\r\n  returning id into v_customer;\r\n\r\n  v_order := gen_random_uuid();\r\n\r\n  -- Create the order row first so order_items satisfy the foreign key.\r\n  insert into public.orders (\r\n    id, customer_id, order_number, status, subtotal, delivery_fee, total,\r\n    customer_name, customer_phone, delivery_date, delivery_time,\r\n    recipient_name, recipient_phone, delivery_address, gift_message, notes\r\n  ) values (\r\n    v_order, v_customer, public.generate_order_number(), 'pending_payment',\r\n    0, v_fee, 0,\r\n    trim(p_customer_name), trim(p_customer_phone), p_delivery_date, p_delivery_time,\r\n    nullif(trim(p_recipient_name), ''), nullif(trim(p_recipient_phone), ''),\r\n    trim(p_delivery_address), nullif(trim(p_gift_message), ''), nullif(trim(p_notes), '')\r\n  );\r\n\r\n  for item in\r\n    select * from jsonb_to_recordset(p_items) as x(product_id uuid, quantity int, options jsonb)\r\n  loop\r\n    if item.quantity is null or item.quantity < 1 or item.quantity > 99 then\r\n      raise exception 'BAD_QUANTITY';\r\n    end if;\r\n\r\n    -- Prices and availability always come from the DB — never from the client.\r\n    select p.title,\r\n           case when p.sale_price > 0 and p.sale_price < p.price then p.sale_price else p.price end,\r\n           (select pi.storage_path from public.product_images pi\r\n             where pi.product_id = p.id order by pi.display_order asc limit 1),\r\n           (p.is_available and p.is_published and p.stock_quantity > 0)\r\n    into v_title, v_unit, v_image, v_available\r\n    from public.products p\r\n    where p.id = item.product_id;\r\n\r\n    if v_title is null then\r\n      raise exception 'PRODUCT_NOT_FOUND';\r\n    end if;\r\n    if not v_available then\r\n      raise exception 'PRODUCT_UNAVAILABLE';\r\n    end if;\r\n\r\n    insert into public.order_items (order_id, product_id, product_title, product_image, quantity, unit_price, selected_options)\r\n    values (v_order, item.product_id, v_title, v_image, item.quantity, v_unit, coalesce(item.options, '{}'::jsonb));\r\n\r\n    v_subtotal := v_subtotal + (v_unit * item.quantity);\r\n  end loop;\r\n\r\n  if v_subtotal >= v_free_threshold then\r\n    v_fee := 0;\r\n  end if;\r\n\r\n  update public.orders\r\n  set subtotal = v_subtotal,\r\n      delivery_fee = v_fee,\r\n      total = v_subtotal + v_fee\r\n  where id = v_order;\r\n\r\n  return v_order;\r\nend $$","grant execute on function public.create_order(text, text, text, date, text, text, text, text, text, jsonb) to anon, authenticated","-- ---------------------------------------------------------------------\r\n-- Privileges (RLS remains the real gate)\r\n-- ---------------------------------------------------------------------\r\n\r\ngrant usage on schema public to anon, authenticated","grant select, insert, update, delete on all tables in schema public to anon, authenticated","-- ---------------------------------------------------------------------\r\n-- Row Level Security\r\n-- ---------------------------------------------------------------------\r\n\r\n-- Is the current user an admin? (security definer avoids RLS recursion)\r\ncreate or replace function public.is_admin()\r\nreturns boolean\r\nlanguage sql\r\nstable\r\nsecurity definer\r\nset search_path = public\r\nas $$\r\n  select exists (\r\n    select 1 from public.profiles\r\n    where id = auth.uid() and role = 'admin'\r\n  );\r\n$$","alter table public.profiles enable row level security","alter table public.categories enable row level security","alter table public.products enable row level security","alter table public.product_images enable row level security","alter table public.product_categories enable row level security","alter table public.tags enable row level security","alter table public.product_tags enable row level security","alter table public.product_options enable row level security","alter table public.customers enable row level security","alter table public.orders enable row level security","alter table public.order_items enable row level security","alter table public.store_settings enable row level security","alter table public.blog_posts enable row level security","alter table public.newsletter_subscribers enable row level security","alter table public.contact_messages enable row level security","-- profiles\r\ndrop policy if exists \\"profiles_read_own\\" on public.profiles","create policy \\"profiles_read_own\\" on public.profiles\r\n  for select using (auth.uid() = id or public.is_admin())","drop policy if exists \\"profiles_update_own\\" on public.profiles","create policy \\"profiles_update_own\\" on public.profiles\r\n  for update using (auth.uid() = id)","drop policy if exists \\"profiles_admin_all\\" on public.profiles","create policy \\"profiles_admin_all\\" on public.profiles\r\n  for all using (public.is_admin())","-- categories: public read, admin write\r\ndrop policy if exists \\"categories_public_read\\" on public.categories","create policy \\"categories_public_read\\" on public.categories\r\n  for select using (true)","drop policy if exists \\"categories_admin_write\\" on public.categories","create policy \\"categories_admin_write\\" on public.categories\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- products: public sees published only\r\ndrop policy if exists \\"products_public_read\\" on public.products","create policy \\"products_public_read\\" on public.products\r\n  for select using (is_published = true)","drop policy if exists \\"products_admin_all\\" on public.products","create policy \\"products_admin_all\\" on public.products\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- product_images\r\ndrop policy if exists \\"product_images_public_read\\" on public.product_images","create policy \\"product_images_public_read\\" on public.product_images\r\n  for select using (\r\n    exists (select 1 from public.products p where p.id = product_id and p.is_published = true)\r\n  )","drop policy if exists \\"product_images_admin_all\\" on public.product_images","create policy \\"product_images_admin_all\\" on public.product_images\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- product_categories\r\ndrop policy if exists \\"product_categories_public_read\\" on public.product_categories","create policy \\"product_categories_public_read\\" on public.product_categories\r\n  for select using (true)","drop policy if exists \\"product_categories_admin_all\\" on public.product_categories","create policy \\"product_categories_admin_all\\" on public.product_categories\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- tags\r\ndrop policy if exists \\"tags_public_read\\" on public.tags","create policy \\"tags_public_read\\" on public.tags\r\n  for select using (true)","drop policy if exists \\"tags_admin_all\\" on public.tags","create policy \\"tags_admin_all\\" on public.tags\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- product_tags\r\ndrop policy if exists \\"product_tags_public_read\\" on public.product_tags","create policy \\"product_tags_public_read\\" on public.product_tags\r\n  for select using (true)","drop policy if exists \\"product_tags_admin_all\\" on public.product_tags","create policy \\"product_tags_admin_all\\" on public.product_tags\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- product_options\r\ndrop policy if exists \\"product_options_public_read\\" on public.product_options","create policy \\"product_options_public_read\\" on public.product_options\r\n  for select using (\r\n    exists (select 1 from public.products p where p.id = product_id and p.is_published = true)\r\n  )","drop policy if exists \\"product_options_admin_all\\" on public.product_options","create policy \\"product_options_admin_all\\" on public.product_options\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- customers\r\ndrop policy if exists \\"customers_admin_read\\" on public.customers","create policy \\"customers_admin_read\\" on public.customers\r\n  for select using (public.is_admin())","drop policy if exists \\"customers_admin_write\\" on public.customers","create policy \\"customers_admin_write\\" on public.customers\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- orders\r\ndrop policy if exists \\"orders_admin_read\\" on public.orders","create policy \\"orders_admin_read\\" on public.orders\r\n  for select using (public.is_admin())","drop policy if exists \\"orders_admin_write\\" on public.orders","create policy \\"orders_admin_write\\" on public.orders\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- order_items\r\ndrop policy if exists \\"order_items_admin_read\\" on public.order_items","create policy \\"order_items_admin_read\\" on public.order_items\r\n  for select using (public.is_admin())","-- store_settings\r\ndrop policy if exists \\"store_settings_public_read\\" on public.store_settings","create policy \\"store_settings_public_read\\" on public.store_settings\r\n  for select using (true)","drop policy if exists \\"store_settings_admin_write\\" on public.store_settings","create policy \\"store_settings_admin_write\\" on public.store_settings\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- blog_posts\r\ndrop policy if exists \\"blog_posts_public_read\\" on public.blog_posts","create policy \\"blog_posts_public_read\\" on public.blog_posts\r\n  for select using (is_published = true)","drop policy if exists \\"blog_posts_admin_all\\" on public.blog_posts","create policy \\"blog_posts_admin_all\\" on public.blog_posts\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- newsletter_subscribers (writes happen via service-role route handler)\r\ndrop policy if exists \\"newsletter_admin_read\\" on public.newsletter_subscribers","create policy \\"newsletter_admin_read\\" on public.newsletter_subscribers\r\n  for select using (public.is_admin())","-- contact_messages (writes happen via service-role route handler)\r\ndrop policy if exists \\"contact_messages_admin_read\\" on public.contact_messages","create policy \\"contact_messages_admin_read\\" on public.contact_messages\r\n  for select using (public.is_admin())","drop policy if exists \\"contact_messages_admin_write\\" on public.contact_messages","create policy \\"contact_messages_admin_write\\" on public.contact_messages\r\n  for all using (public.is_admin()) with check (public.is_admin())","-- ---------------------------------------------------------------------\r\n-- Storage: public \\"media\\" bucket\r\n-- ---------------------------------------------------------------------\r\n\r\ninsert into storage.buckets (id, name, public)\r\nvalues ('media', 'media', true)\r\non conflict (id) do nothing","drop policy if exists \\"media_public_read\\" on storage.objects","create policy \\"media_public_read\\" on storage.objects\r\n  for select using (bucket_id = 'media')"}	init
00002	{"-- =====================================================================\r\n--  Custom flower builder (\\"گل اختصاصی خودت را بساز\\")\r\n--\r\n--  • custom_arrangements — vase types (bouquet / box) with a base price\r\n--  • custom_flowers      — the picker catalog with per-stem prices\r\n--  • create_custom_order — public, validated order creation that prices\r\n--                          the design from the DB (never from the client)\r\n-- =====================================================================\r\n\r\ncreate table if not exists public.custom_arrangements (\r\n  id uuid primary key default gen_random_uuid(),\r\n  slug text not null unique,\r\n  title text not null,\r\n  kind text not null check (kind in ('bouquet', 'box')),\r\n  description text,\r\n  base_price bigint not null default 0 check (base_price >= 0),\r\n  max_stems int not null default 25 check (max_stems between 1 and 100),\r\n  image_path text,\r\n  display_order int not null default 0,\r\n  is_active boolean not null default true,\r\n  created_at timestamptz not null default now()\r\n)","create table if not exists public.custom_flowers (\r\n  id uuid primary key default gen_random_uuid(),\r\n  slug text not null unique,\r\n  title text not null,\r\n  description text,\r\n  price_per_stem bigint not null default 0 check (price_per_stem >= 0),\r\n  color_hex text,\r\n  image_path text,\r\n  max_stems int not null default 15 check (max_stems between 1 and 100),\r\n  display_order int not null default 0,\r\n  is_active boolean not null default true,\r\n  created_at timestamptz not null default now()\r\n)","create index if not exists idx_custom_arrangements_active on public.custom_arrangements(is_active, display_order)","create index if not exists idx_custom_flowers_active on public.custom_flowers(is_active, display_order)","-- ---------------------------------------------------------------------\r\n-- Starter catalog (idempotent — safe to re-run)\r\n-- ---------------------------------------------------------------------\r\n\r\ninsert into public.custom_arrangements\r\n  (id, slug, title, kind, description, base_price, max_stems, image_path, display_order, is_active)\r\nvalues\r\n  ('a0000000-0000-4000-8000-000000000001', 'custom-bouquet', 'دسته‌گل دست‌ساز', 'bouquet',\r\n   'دسته‌گلی که با کاغذ کرافت و روبان ساتن بسته‌بندی می‌شود؛ سبک و خوش‌دست برای هدیه‌های روزمره.',\r\n   350000, 25, '/images/products/roses-red-03.jpg', 1, true),\r\n  ('a0000000-0000-4000-8000-000000000002', 'custom-box', 'باکس گل لوکس', 'box',\r\n   'گل‌ها روی اسفنج مرطوب در باکس مخملی چیده می‌شوند؛ ماندگارتر و مناسب هدیه‌های رسمی.',\r\n   480000, 30, '/images/products/hero-roses-pink.jpg', 2, true)\r\non conflict (id) do nothing","insert into public.custom_flowers\r\n  (id, slug, title, description, price_per_stem, color_hex, image_path, max_stems, display_order, is_active)\r\nvalues\r\n  ('f0000000-0000-4000-8000-000000000001', 'rose-red', 'رز هلندی قرمز',\r\n   'رز مخملی و درشت، نماد عشق.', 85000, '#B3202F', '/images/products/roses-red-03.jpg', 20, 1, true),\r\n  ('f0000000-0000-4000-8000-000000000002', 'rose-pink', 'رز صورتی',\r\n   'رز پاستلی با عطر ملایم.', 78000, '#D895A7', '/images/products/roses-pink-01.jpg', 20, 2, true),\r\n  ('f0000000-0000-4000-8000-000000000003', 'tulip', 'لاله هلندی',\r\n   'لاله رنگارنگ، پیام‌آور بهار.', 65000, '#D96676', '/images/products/tulips-01.jpg', 15, 3, true),\r\n  ('f0000000-0000-4000-8000-000000000004', 'carnation', 'میخک صورتی',\r\n   'گلی پرگل و مقاوم برای حجم‌دهی.', 42000, '#E3A0AD', '/images/products/carnations-pink-01.jpg', 20, 4, true),\r\n  ('f0000000-0000-4000-8000-000000000005', 'hydrangea', 'هورتانسیا',\r\n   'گل‌های گرد و درشت با ابهت.', 165000, '#A9BCD3', '/images/products/hydrangea-01.jpg', 8, 5, true),\r\n  ('f0000000-0000-4000-8000-000000000006', 'peony', 'پئونی',\r\n   'گلبرگ‌های پُر و لطیف، عاشقانه‌ترین انتخاب.', 190000, '#E8B4C0', '/images/products/peony-01.jpg', 8, 6, true),\r\n  ('f0000000-0000-4000-8000-000000000007', 'orchid', 'ارکیده سفید',\r\n   'ظرافت و وقار برای هدیه‌های خاص.', 210000, '#F2ECE2', '/images/products/orchid-white-01.jpg', 6, 7, true),\r\n  ('f0000000-0000-4000-8000-000000000008', 'lilac', 'یاس بنفش',\r\n   'شاخه‌های معطر با رنگ بنفش.', 55000, '#9B7FB5', '/images/products/lilacs-01.jpg', 15, 8, true)\r\non conflict (id) do nothing","-- ---------------------------------------------------------------------\r\n-- Public order creation for custom designs\r\n-- ---------------------------------------------------------------------\r\n\r\ncreate or replace function public.create_custom_order(\r\n  p_customer_name text,\r\n  p_customer_phone text,\r\n  p_delivery_address text,\r\n  p_delivery_date date,\r\n  p_delivery_time text,\r\n  p_recipient_name text,\r\n  p_recipient_phone text,\r\n  p_gift_message text,\r\n  p_description text,\r\n  p_arrangement_id uuid,\r\n  p_flowers jsonb,\r\n  p_style text,\r\n  p_palette text\r\n)\r\nreturns uuid\r\nlanguage plpgsql\r\nsecurity definer\r\nset search_path = public\r\nas $$\r\ndeclare\r\n  v_customer uuid;\r\n  v_order uuid;\r\n  v_fee bigint;\r\n  v_free_threshold bigint;\r\n  v_kind text;\r\n  v_arrangement text;\r\n  v_image text;\r\n  v_max_stems int;\r\n  v_unit bigint;\r\n  v_stems int := 0;\r\n  v_summary jsonb := '{}'::jsonb;\r\n  item record;\r\n  v_flower_title text;\r\n  v_flower_price bigint;\r\nbegin\r\n  if length(trim(p_customer_name)) < 2 then\r\n    raise exception 'INVALID_NAME';\r\n  end if;\r\n  if length(regexp_replace(trim(p_customer_phone), '\\\\D', '', 'g')) < 7 then\r\n    raise exception 'INVALID_PHONE';\r\n  end if;\r\n  if length(trim(p_delivery_address)) < 5 then\r\n    raise exception 'INVALID_ADDRESS';\r\n  end if;\r\n  if p_flowers is null or jsonb_array_length(p_flowers) = 0 then\r\n    raise exception 'EMPTY_DESIGN';\r\n  end if;\r\n\r\n  select title, kind, base_price, image_path, max_stems\r\n  into v_arrangement, v_kind, v_unit, v_image, v_max_stems\r\n  from public.custom_arrangements\r\n  where id = p_arrangement_id and is_active = true;\r\n\r\n  if v_arrangement is null then\r\n    raise exception 'ARRANGEMENT_NOT_FOUND';\r\n  end if;\r\n\r\n  for item in\r\n    select * from jsonb_to_recordset(p_flowers) as x(flower_id uuid, quantity int)\r\n  loop\r\n    if item.quantity is null or item.quantity < 1 or item.quantity > 100 then\r\n      raise exception 'BAD_QUANTITY';\r\n    end if;\r\n\r\n    -- Names and prices always come from the DB — never from the client.\r\n    select title, price_per_stem\r\n    into v_flower_title, v_flower_price\r\n    from public.custom_flowers\r\n    where id = item.flower_id and is_active = true;\r\n\r\n    if v_flower_title is null then\r\n      raise exception 'FLOWER_NOT_FOUND';\r\n    end if;\r\n\r\n    v_stems := v_stems + item.quantity;\r\n    v_unit := v_unit + (v_flower_price * item.quantity);\r\n    v_summary := v_summary || jsonb_build_object(\r\n      v_flower_title,\r\n      translate(item.quantity::text, '0123456789', '۰۱۲۳۴۵۶۷۸۹') || ' شاخه'\r\n    );\r\n  end loop;\r\n\r\n  if v_stems > v_max_stems then\r\n    raise exception 'TOO_MANY_STEMS';\r\n  end if;\r\n\r\n  v_summary := jsonb_build_object('سفارشی', 'بله')\r\n    || jsonb_build_object('نوع', case v_kind when 'box' then 'باکس گل' else 'دسته‌گل' end)\r\n    || jsonb_build_object('تعداد شاخه', translate(v_stems::text, '0123456789', '۰۱۲۳۴۵۶۷۸۹') || ' شاخه')\r\n    || jsonb_build_object('طرح', coalesce(nullif(left(trim(coalesce(p_style, '')), 60), ''), 'سلیقه طراح'))\r\n    || jsonb_build_object('رنگ‌بندی', coalesce(nullif(left(trim(coalesce(p_palette, '')), 60), ''), 'ترکیبی'))\r\n    || v_summary;\r\n\r\n  select coalesce((select value::bigint from public.store_settings where key = 'delivery_fee'), 120000) into v_fee;\r\n  select coalesce((select value::bigint from public.store_settings where key = 'free_delivery_threshold'), 3000000) into v_free_threshold;\r\n\r\n  if v_unit >= v_free_threshold then\r\n    v_fee := 0;\r\n  end if;\r\n\r\n  insert into public.customers (name, phone)\r\n  values (trim(p_customer_name), trim(p_customer_phone))\r\n  on conflict (phone) do update set name = excluded.name\r\n  returning id into v_customer;\r\n\r\n  v_order := gen_random_uuid();\r\n\r\n  insert into public.orders (\r\n    id, customer_id, order_number, status, subtotal, delivery_fee, total,\r\n    customer_name, customer_phone, delivery_date, delivery_time,\r\n    recipient_name, recipient_phone, delivery_address, gift_message, notes\r\n  ) values (\r\n    v_order, v_customer, public.generate_order_number(), 'pending_payment',\r\n    v_unit, v_fee, v_unit + v_fee,\r\n    trim(p_customer_name), trim(p_customer_phone), p_delivery_date, p_delivery_time,\r\n    nullif(trim(p_recipient_name), ''), nullif(trim(p_recipient_phone), ''),\r\n    trim(p_delivery_address), nullif(trim(p_gift_message), ''),\r\n    nullif(left(trim(coalesce(p_description, '')), 1000), '')\r\n  );\r\n\r\n  insert into public.order_items (\r\n    order_id, product_id, product_title, product_image,\r\n    quantity, unit_price, selected_options\r\n  ) values (\r\n    v_order, null,\r\n    (case v_kind when 'box' then 'باکس گل سفارشی — ' else 'دسته‌گل سفارشی — ' end) || v_arrangement,\r\n    v_image, 1, v_unit, v_summary\r\n  );\r\n\r\n  return v_order;\r\nend $$","grant execute on function public.create_custom_order(text, text, text, date, text, text, text, text, text, uuid, jsonb, text, text) to anon, authenticated","-- ---------------------------------------------------------------------\r\n-- Privileges + Row Level Security\r\n-- ---------------------------------------------------------------------\r\n\r\ngrant select, insert, update, delete on public.custom_arrangements to anon, authenticated","grant select, insert, update, delete on public.custom_flowers to anon, authenticated","alter table public.custom_arrangements enable row level security","alter table public.custom_flowers enable row level security","drop policy if exists \\"custom_arrangements_public_read\\" on public.custom_arrangements","create policy \\"custom_arrangements_public_read\\" on public.custom_arrangements\r\n  for select using (is_active = true)","drop policy if exists \\"custom_arrangements_admin_all\\" on public.custom_arrangements","create policy \\"custom_arrangements_admin_all\\" on public.custom_arrangements\r\n  for all using (public.is_admin()) with check (public.is_admin())","drop policy if exists \\"custom_flowers_public_read\\" on public.custom_flowers","create policy \\"custom_flowers_public_read\\" on public.custom_flowers\r\n  for select using (is_active = true)","drop policy if exists \\"custom_flowers_admin_all\\" on public.custom_flowers","create policy \\"custom_flowers_admin_all\\" on public.custom_flowers\r\n  for all using (public.is_admin()) with check (public.is_admin())"}	custom_builder
\.


--
-- Data for Name: seed_files; Type: TABLE DATA; Schema: supabase_migrations; Owner: postgres
--

COPY supabase_migrations.seed_files (path, hash) FROM stdin;
supabase/seed.sql	b2b92d6e8840f3a4310291e71f99a2ebe415027cbf673a9893bb68af020ad5af
\.


--
-- Data for Name: secrets; Type: TABLE DATA; Schema: vault; Owner: supabase_admin
--

COPY vault.secrets (id, name, description, secret, key_id, nonce, created_at, updated_at) FROM stdin;
\.


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: supabase_auth_admin
--

SELECT pg_catalog.setval('auth.refresh_tokens_id_seq', 1, false);


--
-- Name: subscription_id_seq; Type: SEQUENCE SET; Schema: realtime; Owner: supabase_realtime_admin
--

SELECT pg_catalog.setval('realtime.subscription_id_seq', 1, false);


--
-- Name: hooks_id_seq; Type: SEQUENCE SET; Schema: supabase_functions; Owner: supabase_functions_admin
--

SELECT pg_catalog.setval('supabase_functions.hooks_id_seq', 1, false);


--
-- PostgreSQL database dump complete
--

\unrestrict xsvPMkUBgVKCtyfyh0yadHAg19fwaRv2rvWYYETpFbzTXQlkzflW5QOL57nE37F


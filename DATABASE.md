# Banco de dados

O banco ativo não foi acessado. A lista abaixo é um inventário de identificadores encontrados no código publicado, não um dump de esquema. O arquivo SQL de clubes V90 recuperado está em `sql/clubes-v90-historico.sql`; é parcial e histórico, não deve ser executado automaticamente.

## Dependências identificadas

- `pool_accept_ranked`
- `pool_add_friend`
- `pool_admin_check99`
- `pool_admin_coins99`
- `pool_admin_history99`
- `pool_admin_players99`
- `pool_answer_challenge`
- `pool_answer_friend`
- `pool_bot_finish`
- `pool_bot_open_match`
- `pool_bot_recover`
- `pool_bot_start`
- `pool_box_action`
- `pool_box_status`
- `pool_cancel_challenge`
- `pool_club90`
- `pool_clubs90_name_check`
- `pool_create_challenge`
- `pool_cue_action`
- `pool_cues`
- `pool_daily52`
- `pool_dm97`
- `pool_earned96`
- `pool_find_friend`
- `pool_history50`
- `pool_list_challenges`
- `pool_missions48`
- `pool_my_friends`
- `pool_nick_available`
- `pool_pass_action93`
- `pool_players`
- `pool_profile_photos`
- `pool_random_cancel`
- `pool_random_poll`
- `pool_random_ready`
- `pool_ranked_open_match`
- `pool_ranked_recover`
- `pool_ranked_status`
- `pool_report_ranked`
- `pool_season55`
- `pool_season551`
- `pool_send_coins`
- `pool_sound56`
- `pool_style54_lookup`
- `pool_style94_lookup`
- `pool_style94_save`
- `pool_style94_unlocks`
- `pool_tournament47`
- `pool_transfer_history`
- `pool_tutorial982`
- `pool_weekly95`
- `pool_world_ranking`

## Backup real (pendente)

Exporte a estrutura pelo Supabase CLI, instalado e vinculado ao projeto autorizado: `supabase db dump --linked -f database.sql`. Revise se inclui tabelas, funções, triggers e políticas necessários, além das configurações externas ao esquema. Revise informações sensíveis antes de versionar. Referência: https://supabase.com/docs/reference/cli/supabase-db-dump.

Dados de jogadores, usuários de autenticação e arquivos de Storage exigem backup separado e privado. Não publique esses dados no GitHub. Teste a restauração antes de considerar o backup completo. Não há database.sql integral verificado neste pacote.

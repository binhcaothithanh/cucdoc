<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Wall_model extends My_Model
{
    public function __construct()
    {
        parent::__construct();
    }

    public function get_news_feed($user_id, $limit = 10, $offset = 0)
    {
        $limit = max(1, min(50, (int) $limit));
        $offset = max(0, (int) $offset);
        $sql = "SELECT feed.* FROM (
                    SELECT 'post' AS feed_type, n.id, n.author_id, n.service_id,
                           n.title, n.content, n.image, n.created_at,
                           p.full_name AS author_name, p.avatar_url AS author_avatar,
                           s.title AS service_title, s.price AS service_price,
                           u.status AS provider_status
                    FROM news n
                    INNER JOIN services s ON s.id = n.service_id
                    INNER JOIN users u ON u.id = n.author_id
                    LEFT JOIN profiles p ON p.user_id = n.author_id
                    WHERE n.status = 'published' AND s.status = 'active'
                      AND u.role = 'provider' AND u.status <> 'banned'
                      AND n.author_id <> ?
                    UNION ALL
                    SELECT 'service' AS feed_type, s.id, s.provider_id AS author_id, s.id AS service_id,
                           s.title, COALESCE(s.description, '') AS content, s.image, s.created_at,
                           p.full_name AS author_name, p.avatar_url AS author_avatar,
                           s.title AS service_title, s.price AS service_price,
                           u.status AS provider_status
                    FROM services s
                    INNER JOIN users u ON u.id = s.provider_id
                    LEFT JOIN profiles p ON p.user_id = s.provider_id
                    WHERE s.status = 'active' AND u.role = 'provider'
                      AND u.status <> 'banned' AND s.provider_id <> ?
                ) AS feed
                ORDER BY feed.created_at DESC, feed.id DESC
                LIMIT ? OFFSET ?";
        return $this->db->query($sql, array((int) $user_id, (int) $user_id, $limit, $offset))->result_array();
    }

    public function create_post($data)
    {
        $service = $this->db->select('s.id, s.provider_id, s.status, u.role, u.status AS provider_status')
            ->from('services s')->join('users u', 'u.id = s.provider_id')
            ->where('s.id', (int) $data['service_id'])->limit(1)->get()->row_array();
        if (!$service || (int) $service['provider_id'] !== (int) $data['author_id'] ||
            $service['status'] !== 'active' || $service['role'] !== 'provider' || $service['provider_status'] === 'banned') {
            return FALSE;
        }

        $insert = array(
            'author_id' => (int) $data['author_id'],
            'service_id' => (int) $data['service_id'],
            'title' => $data['title'],
            'content' => $data['content'],
            'image' => isset($data['image']) ? $data['image'] : NULL,
            'status' => 'published'
        );
        if (!$this->db->insert('news', $insert)) return FALSE;
        return (int) $this->db->insert_id();
    }
}

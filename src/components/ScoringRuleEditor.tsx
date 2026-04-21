import { useState } from 'react';
import { ScoringRule } from '../types';
import { generateId } from '../utils/storage';

interface ScoringRuleEditorProps {
  rules: ScoringRule[];
  onUpdate: (rules: ScoringRule[]) => void;
}

const ScoringRuleEditor = ({ rules, onUpdate }: ScoringRuleEditorProps) => {
  const [newRule, setNewRule] = useState<Partial<ScoringRule>>({
    name: '',
    description: '',
    minScore: 0,
    maxScore: 100,
    result: '',
  });

  const addRule = () => {
    if (!newRule.name || !newRule.result) return;
    
    const rule: ScoringRule = {
      id: generateId(),
      name: newRule.name || '',
      description: newRule.description || '',
      minScore: newRule.minScore || 0,
      maxScore: newRule.maxScore || 100,
      result: newRule.result || '',
    };
    
    onUpdate([...rules, rule]);
    setNewRule({
      name: '',
      description: '',
      minScore: 0,
      maxScore: 100,
      result: '',
    });
  };

  const updateRule = (ruleId: string, updates: Partial<ScoringRule>) => {
    const updatedRules = rules.map(rule =>
      rule.id === ruleId ? { ...rule, ...updates } : rule
    );
    onUpdate(updatedRules);
  };

  const deleteRule = (ruleId: string) => {
    onUpdate(rules.filter(rule => rule.id !== ruleId));
  };

  return (
    <div className="scoring-rule-editor card">
      <h3>评分规则设置</h3>
      <p className="description">
        设置不同分数段对应的结果说明，用于问卷完成后自动计算结果。
      </p>

      {rules.length > 0 && (
        <div className="rules-list">
          {rules.map((rule) => (
            <div key={rule.id} className="rule-item card">
              <div className="rule-header">
                <input
                  type="text"
                  className="form-input"
                  value={rule.name}
                  onChange={(e) => updateRule(rule.id, { name: e.target.value })}
                  placeholder="规则名称"
                />
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteRule(rule.id)}
                >
                  删除
                </button>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">最低分值</label>
                  <input
                    type="number"
                    className="form-input"
                    value={rule.minScore}
                    onChange={(e) => updateRule(rule.id, { minScore: Number(e.target.value) })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">最高分值</label>
                  <input
                    type="number"
                    className="form-input"
                    value={rule.maxScore}
                    onChange={(e) => updateRule(rule.id, { maxScore: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">规则描述（可选）</label>
                <input
                  type="text"
                  className="form-input"
                  value={rule.description}
                  onChange={(e) => updateRule(rule.id, { description: e.target.value })}
                  placeholder="规则描述"
                />
              </div>
              <div className="form-group">
                <label className="form-label">结果说明</label>
                <textarea
                  className="form-input textarea"
                  value={rule.result}
                  onChange={(e) => updateRule(rule.id, { result: e.target.value })}
                  placeholder="输入该分数段对应的结果说明..."
                  rows={2}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="add-rule-section">
        <h4>添加新规则</h4>
        <div className="form-group">
          <label className="form-label">规则名称</label>
          <input
            type="text"
            className="form-input"
            value={newRule.name || ''}
            onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
            placeholder="例如：高满意度"
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">最低分值</label>
            <input
              type="number"
              className="form-input"
              value={newRule.minScore || 0}
              onChange={(e) => setNewRule({ ...newRule, minScore: Number(e.target.value) })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">最高分值</label>
            <input
              type="number"
              className="form-input"
              value={newRule.maxScore || 100}
              onChange={(e) => setNewRule({ ...newRule, maxScore: Number(e.target.value) })}
            />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">规则描述（可选）</label>
          <input
            type="text"
            className="form-input"
            value={newRule.description || ''}
            onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
            placeholder="规则描述"
          />
        </div>
        <div className="form-group">
          <label className="form-label">结果说明</label>
          <textarea
            className="form-input textarea"
            value={newRule.result || ''}
            onChange={(e) => setNewRule({ ...newRule, result: e.target.value })}
            placeholder="输入该分数段对应的结果说明..."
            rows={2}
          />
        </div>
        <button className="btn btn-primary" onClick={addRule}>
          添加规则
        </button>
      </div>
    </div>
  );
};

export default ScoringRuleEditor;

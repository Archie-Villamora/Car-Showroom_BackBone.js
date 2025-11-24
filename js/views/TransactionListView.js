var app = app || {};

app.TransactionListView = Backbone.View.extend({
    template: _.template($('#transaction-history-template').html()),

    initialize: function() {
        this.listenTo(app.transactions, 'add', this.addOne);
        this.listenTo(app.transactions, 'reset', this.addAll);
    },

    render: function() {
        this.$el.html(this.template());
        this.addAll();
        return this;
    },

    addOne: function(transaction) {
        var view = new app.TransactionView({ model: transaction });
        this.$('#transaction-list').append(view.render().el);
    },

    addAll: function() {
        this.$('#transaction-list').empty();
        if (app.transactions.length === 0) {
            this.$('#transaction-list').html('<tr><td colspan="7" class="text-center text-muted">No transactions yet</td></tr>');
        } else {
            app.transactions.each(this.addOne, this);
        }
    }
});
#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], viz[101];

void dfs(int x)
{
    viz[x] = 1;
    for (int y = 1; y <= n; y++)
        if (a[x][y] == 1 && viz[y] == 0)
        {
            cout << x << " " << y << "\n";  // [x,y] ramane in arbore
            dfs(y);
        }
}

int main()
{
    int x, y;
    fin >> n >> m;                      // graf conex
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    dfs(1);
    cout << "muchii eliminate: " << m - (n - 1) << "\n";
    return 0;
}
